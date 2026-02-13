from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import UserSerializer, toDoSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from .models import toDo
from rest_framework.response import Response

class toDoListView(generics.ListCreateAPIView):
    serializer_class = toDoSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        #return toDo.objects.filter(author=self.request.user)
        queryset = toDo.objects.filter(author=self.request.user)
        limit = self.request.query_params.get("limit")

        if limit:
            try:
                limit=int(limit)
                return queryset[:limit]
            except ValueError:
                pass
        return queryset
    
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(author=self.request.user)
        else:
            print(serializer.errors)

class toDoDetailView(generics.RetrieveAPIView):
    serializer_class = toDoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return toDo.objects.filter(author=self.request.user)

    
class toDoDelete(generics.DestroyAPIView):
    serializer_class = toDoSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return toDo.objects.filter(author=self.request.user)

class toDoUpdate(generics.UpdateAPIView):
    serializer_class = toDoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return toDo.objects.filter(author=self.request.user)
    

class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class UserProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        profile_pic_url = user.profile.profile_pic.url if hasattr(user, 'profile') and user.profile.profile_pic else None
        return Response({
            "username": user.username,
            "profile_pic": profile_pic_url
        })


class LoginView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response({"error": "Both email and password are required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "Invalid Email/Password"}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(email=user.username, password=password)  
        if user is None:
            return Response({"error": "Invalid Email/Password"}, status=status.HTTP_400_BAD_REQUEST)

        refresh = RefreshToken.for_user(user)
        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh)
        })



class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response({"message": "User registered successfully"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
