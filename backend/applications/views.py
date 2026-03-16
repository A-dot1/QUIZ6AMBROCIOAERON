import uuid
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import SellerApplication
from .serializers import SellerApplicationSerializer
from users.permissions import IsAdmin


class SubmitApplicationView(generics.CreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = SellerApplicationSerializer

    def create(self, request, *args, **kwargs):
        if SellerApplication.objects.filter(user=request.user).exists():
            return Response({'detail': 'Application already submitted.'}, status=status.HTTP_400_BAD_REQUEST)
        return super().create(request, *args, **kwargs)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ListApplicationView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsAdmin]
    serializer_class = SellerApplicationSerializer
    queryset = SellerApplication.objects.all().order_by('-created_at')


class ApproveApplicationView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsAdmin]

    def post(self, request, pk):
        try:
            application = SellerApplication.objects.get(pk=pk)
        except SellerApplication.DoesNotExist:
            return Response({'detail': 'Not found.'}, status=status.HTTP_404_NOT_FOUND)
        application.status = 'approved'
        application.save()
        user = application.user
        user.role = 'seller'
        user.merchant_id = uuid.uuid4().hex[:12].upper()
        user.save()
        return Response({'detail': 'Application approved.', 'merchant_id': user.merchant_id})


class DeclineApplicationView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsAdmin]

    def post(self, request, pk):
        try:
            application = SellerApplication.objects.get(pk=pk)
        except SellerApplication.DoesNotExist:
            return Response({'detail': 'Not found.'}, status=status.HTTP_404_NOT_FOUND)
        reason = request.data.get('decline_reason', '').strip()
        if not reason:
            return Response({'detail': 'Decline reason is required.'}, status=status.HTTP_400_BAD_REQUEST)
        application.status = 'declined'
        application.decline_reason = reason
        application.save()
        return Response({'detail': 'Application declined.'})
