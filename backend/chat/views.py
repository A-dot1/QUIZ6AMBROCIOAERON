from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status
from django.conf import settings
from openai import OpenAI


class AIChatbotView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        message = request.data.get('message', '').strip()
        if not message:
            return Response({'detail': 'Message is required.'}, status=status.HTTP_400_BAD_REQUEST)

        if not settings.OPENROUTER_API_KEY:
            return Response({'detail': 'OpenRouter API key is not configured.'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        client = OpenAI(
            api_key=settings.OPENROUTER_API_KEY,
            base_url='https://openrouter.ai/api/v1',
        )
        try:
            response = client.chat.completions.create(
                model=settings.OPENROUTER_MODEL,
                messages=[
                    {
                        'role': 'system',
                        'content': (
                            'You are a helpful assistant for a Appliance Repair Services marketplace. '
                            'Answer only questions about appliance repair services, how to hire experts, '
                            'pricing, how to become a seller, or how to place orders. '
                            'Decline anything outside this scope.'
                        ),
                    },
                    {'role': 'user', 'content': message},
                ],
                extra_headers={
                    'HTTP-Referer': settings.OPENROUTER_SITE_URL,
                    'X-Title': settings.OPENROUTER_SITE_NAME,
                },
            )
            reply = response.choices[0].message.content
            return Response({'reply': reply})
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
