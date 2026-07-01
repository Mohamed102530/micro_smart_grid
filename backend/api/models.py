from django.db import models

class EnergyReading(models.Model):
    timestamp = models.DateTimeField(db_index=True)
    unit_id = models.CharField(max_length=20, db_index=True)
    consumption = models.FloatField(help_text="Energy consumption in kW")
    voltage = models.FloatField(help_text="Voltage in V")
    current = models.FloatField(help_text="Current in A")

    class Meta:
        ordering = ["-timestamp"]

    def __str__(self):
        return f"{self.unit_id} @ {self.timestamp}: {self.consumption} kW"


class EnergyPrediction(models.Model):
    unit_id = models.CharField(max_length=20)
    hour = models.IntegerField()
    temperature = models.FloatField()
    predicted_load = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.unit_id} → {self.predicted_load}"