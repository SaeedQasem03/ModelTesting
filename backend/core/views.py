from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import TestingSession, ModelConversation, ChatMessage, Feedback
from .serializers import TestingSessionSerializer, ModelConversationSerializer, ChatMessageSerializer
from .services import get_gemini_response

class TestingSessionViewSet(viewsets.ModelViewSet):
    queryset = TestingSession.objects.all()
    serializer_class = TestingSessionSerializer

    @action(detail=True, methods=['post'])
    def prompt(self, request, pk=None):
        session = self.get_object()
        prompt_text = request.data.get('prompt')
        
        if not prompt_text:
            return Response({'error': 'Prompt is required'}, status=status.HTTP_400_BAD_REQUEST)

        # Ensure conversations exist
        conv_a, _ = ModelConversation.objects.get_or_create(session=session, model_identifier='A')
        conv_b, _ = ModelConversation.objects.get_or_create(session=session, model_identifier='B')

        # Process for Model A
        self._process_turn(session, conv_a, prompt_text)
        # Process for Model B
        self._process_turn(session, conv_b, prompt_text)

        return Response(self.get_serializer(session).data)

    @action(detail=True, methods=['post'])
    def nudge(self, request, pk=None):
        session = self.get_object()
        model_id = request.data.get('model_identifier') # 'A' or 'B'
        nudge_text = request.data.get('nudge')

        if not model_id or not nudge_text:
            return Response({'error': 'Model identifier and nudge text are required'}, status=status.HTTP_400_BAD_REQUEST)

        conversation = get_object_or_404(ModelConversation, session=session, model_identifier=model_id)
        
        # Process Nudge
        self._process_turn(session, conversation, nudge_text, is_nudge=True)

        return Response(self.get_serializer(session).data)

    @action(detail=True, methods=['post'])
    def feedback(self, request, pk=None):
        session = self.get_object()
        model_id = request.data.get('model_identifier')
        is_correct = request.data.get('is_correct')
        comments = request.data.get('comments', '')

        conversation = get_object_or_404(ModelConversation, session=session, model_identifier=model_id)
        
        Feedback.objects.create(
            conversation=conversation,
            is_correct=is_correct,
            comments=comments
        )

        return Response({'status': 'success'})

    def _process_turn(self, session, conversation, user_text, is_nudge=False):
        # Save User Message
        ChatMessage.objects.create(
            conversation=conversation,
            role='user',
            content=user_text,
            is_nudge=is_nudge
        )

        # Build History
        history_msgs = conversation.messages.order_by('timestamp')
        history = [{'role': msg.role, 'content': msg.content} for msg in history_msgs]
        
        # Remove the last message (current one) from history passed to API if we want to treat it as "new_prompt"
        # But get_gemini_response takes history + new_prompt.
        # So history should be everything BEFORE the current message.
        api_history = history[:-1] 

        # Call Gemini
        response_text = get_gemini_response(session.system_prompt, api_history, user_text)

        # Save Model Response
        ChatMessage.objects.create(
            conversation=conversation,
            role='model',
            content=response_text
        )
