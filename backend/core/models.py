from django.db import models

class TestingSession(models.Model):
    TASK_CHOICES = [
        ('continuation', 'Task Continuation'),
        ('correction', 'Course Correction'),
        ('instructional', 'Instructional'),
    ]
    GENRE_CHOICES = [
        ('code', 'Code Generation'),
        ('informational', 'Informational'),
        ('conversation', 'Normal Conversation'),
        ('other', 'Other'),
    ]

    task_type = models.CharField(max_length=50, choices=TASK_CHOICES)
    genre = models.CharField(max_length=50, choices=GENRE_CHOICES)
    system_prompt = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class ModelConversation(models.Model):
    MODEL_CHOICES = [
        ('A', 'Model A'),
        ('B', 'Model B'),
    ]
    session = models.ForeignKey(TestingSession, on_delete=models.CASCADE, related_name='conversations')
    model_identifier = models.CharField(max_length=10, choices=MODEL_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

class ChatMessage(models.Model):
    ROLE_CHOICES = [
        ('user', 'User'),
        ('model', 'Model'),
        ('system', 'System'),
    ]
    conversation = models.ForeignKey(ModelConversation, on_delete=models.CASCADE, related_name='messages')
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
    is_nudge = models.BooleanField(default=False) # To identify if this was a nudge message

class Feedback(models.Model):
    conversation = models.ForeignKey(ModelConversation, on_delete=models.CASCADE, related_name='feedbacks')
    is_correct = models.BooleanField()
    comments = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
