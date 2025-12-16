import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings


@api_view(['GET'])
def get_weather(request):
    city = request.GET.get('city')

    if not city:
        return Response(
            {"error": "City is required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?q={city}&appid={settings.WEATHER_API_KEY}&units=metric"
    )

    response = requests.get(url)
    data = response.json()

    if response.status_code != 200:
        return Response(
            {"error": data.get("message", "City not found")},
            status=response.status_code
        )

    result = {
        "city": data["name"],
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "description": data["weather"][0]["description"]
    }

    return Response(result, status=status.HTTP_200_OK)
