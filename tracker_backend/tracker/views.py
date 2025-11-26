from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Location
from rest_framework import status
from .serializers import LocationSerializer

@api_view(['POST'])
def track_location(request):
    serializer = LocationSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"status": "success", "data": serializer.data})
    return Response({"status": "error", "errors": serializer.errors}, status=400)

@api_view(['GET'])
def get_latest_location(request, device_id):
    location = Location.objects.filter(device_id=device_id).order_by('-timestamp').first()
    if not location:
        return Response({"status": "error", "message": "No data found"}, status=404)
    serializer = LocationSerializer(location)
    return Response(serializer.data)

@api_view(['GET', 'POST'])
def location_list_create(request):
    if request.method == 'POST':
        serializer = LocationSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'GET':
        locations = Location.objects.all()
        serializer = LocationSerializer(locations, many=True)
        return Response(LocationSerializer(locations, many=True).data)
