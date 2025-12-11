from django.db import models

class UserProfile(models.Model):
    user_id = models.CharField(max_length=10, unique=True)
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    # This links a user to another user (their manager)
    manager = models.ForeignKey(
        'self', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='team'
    )

    def __str__(self):
        return self.name

    @property
    def manager_name(self):
        return self.manager.name if self.manager else '—'
