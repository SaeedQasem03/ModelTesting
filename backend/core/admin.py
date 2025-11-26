from django.contrib import admin
from .models import TestingSession, ModelConversation, ChatMessage, Feedback

@admin.register(TestingSession)
class TestingSessionAdmin(admin.ModelAdmin):
    list_display = ('id', 'task_type', 'genre', 'created_at')
    list_filter = ('task_type', 'genre')

@admin.register(ModelConversation)
class ModelConversationAdmin(admin.ModelAdmin):
    list_display = ('id', 'session', 'model_identifier', 'created_at')
    list_filter = ('model_identifier',)

@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ('id', 'conversation', 'role', 'is_nudge', 'timestamp')
    list_filter = ('role', 'is_nudge')

@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ('id', 'conversation', 'is_correct', 'created_at')
    list_filter = ('is_correct',)
