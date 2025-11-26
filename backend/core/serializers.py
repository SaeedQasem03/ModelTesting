from rest_framework import serializers
from .models import TestingSession, ModelConversation, ChatMessage, Feedback

class ChatMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatMessage
        fields = ['id', 'role', 'content', 'timestamp', 'is_nudge']

class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = ['id', 'is_correct', 'comments', 'created_at']

class ModelConversationSerializer(serializers.ModelSerializer):
    messages = ChatMessageSerializer(many=True, read_only=True)
    feedbacks = FeedbackSerializer(many=True, read_only=True)

    class Meta:
        model = ModelConversation
        fields = ['id', 'model_identifier', 'messages', 'feedbacks']

class TestingSessionSerializer(serializers.ModelSerializer):
    conversations = ModelConversationSerializer(many=True, read_only=True)

    class Meta:
        model = TestingSession
        fields = ['id', 'task_type', 'genre', 'system_prompt', 'created_at', 'conversations']
