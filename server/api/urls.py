from django.urls import path
from .views import *

urlpatterns = [
    path("to-do/", toDoListView.as_view(), name="add_item"),
    path("to-do/delete/<int:pk>/", toDoDelete.as_view(), name="delete_item"),
    path('to-do/<int:pk>/', toDoDetailView.as_view(), name='to-do-detail'),
    path("to-do/update/<int:pk>/", toDoUpdate.as_view(), name="edit_item"),
    path("user/profile/", UserProfileView.as_view(), name="user_profile"),
]