import xml.etree.ElementTree as ET
import os
from django.core.management.base import BaseCommand
from users.models import UserProfile

# IMPORTANT: Create a dummy XML file for testing named 'users_data.xml' 
# in the root of your Django project (backend/users_data.xml)

class Command(BaseCommand):
    help = 'Loads user data from an XML file and sets manager relationships.'

    def handle(self, *args, **options):
        # Assumes the XML file is in the root of the Django project folder
        xml_file_path = os.path.join(os.getcwd(), 'users_data.xml') 
        
        # --- 1. First Pass: Create User objects without managers ---
        user_data_for_linking = []
        try:
            tree = ET.parse(xml_file_path)
            root = tree.getroot()
        except FileNotFoundError:
            self.stdout.write(self.style.ERROR(f'XML file not found at {xml_file_path}'))
            self.stdout.write(self.style.NOTICE('Please create users_data.xml in the project root.'))
            return

        for user_element in root.findall('user'):
            user_id = user_element.find('id').text.strip()
            name = user_element.find('name').text.strip()
            title = user_element.find('title').text.strip()
            email = user_element.find('email').text.strip()
            
            # manager_id may not exist or be empty
            manager_id_element = user_element.find('manager_id')
            manager_id = manager_id_element.text.strip() if manager_id_element is not None and manager_id_element.text else None

            UserProfile.objects.get_or_create(
                user_id=user_id,
                defaults={
                    'name': name,
                    'title': title,
                    'email': email,
                    # Manager is intentionally left None/null on creation
                }
            )
            user_data_for_linking.append({'user_id': user_id, 'manager_id': manager_id})

        self.stdout.write(self.style.SUCCESS('Successfully created/updated all UserProfile records.'))

        # --- 2. Second Pass: Set Manager relationships ---
        for data in user_data_for_linking:
            user = UserProfile.objects.get(user_id=data['user_id'])
            manager_id = data['manager_id']
            
            if manager_id:
                try:
                    manager = UserProfile.objects.get(user_id=manager_id)
                    user.manager = manager
                    user.save()
                except UserProfile.DoesNotExist:
                    self.stdout.write(self.style.WARNING(f"Manager ID {manager_id} not found for user {user.name}"))
            
        self.stdout.write(self.style.SUCCESS('Successfully linked all managers.'))