from django.db import models
from django.contrib.auth.models import User

#User.add_to_class('profile_pic', models.ImageField(upload_to='profile_pics/', blank=True, null=True))

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    profile_pic = models.ImageField(upload_to='profile_pics/', blank=True, null=True)

    def __str__(self):
        return self.user.username

class toDo(models.Model):
    title = models.CharField(max_length=50, null=False, blank=False)
    description = models.TextField(null=False, blank=False)
    isDone = models.BooleanField(default=False)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="toDo")
    
    def __str__(self):
        return self.title

