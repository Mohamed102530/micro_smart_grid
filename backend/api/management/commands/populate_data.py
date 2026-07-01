
import csv
import os
from datetime import datetime
from django.core.management.base import BaseCommand
from api.models import EnergyReading

class Command(BaseCommand):
    help = "Populate database with sample energy data from CSV"

    def handle(self, *args, **options):
        csv_path = os.path.join(os.path.dirname(__file__), "../../../../data/energy_data.csv")
        csv_path = os.path.abspath(csv_path)
        if not os.path.exists(csv_path):
            self.stderr.write(f"CSV not found at {csv_path}")
            return

        EnergyReading.objects.all().delete()
        readings = []
        with open(csv_path) as f:
            reader = csv.DictReader(f)
            for row in reader:
                readings.append(EnergyReading(
                    timestamp=datetime.fromisoformat(row["timestamp"]),
                    unit_id=row["unit_id"],
                    consumption=float(row["consumption"]),
                    voltage=float(row["voltage"]),
                    current=float(row["current"]),
                ))
        EnergyReading.objects.bulk_create(readings)
        self.stdout.write(self.style.SUCCESS(f"Loaded {len(readings)} readings"))
