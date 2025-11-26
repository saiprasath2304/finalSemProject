from django.db import models

class Location(models.Model):
    device_id = models.CharField(max_length=50)
    latitude = models.FloatField()
    longitude = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.device_id} - ({self.latitude}, {self.longitude})"
