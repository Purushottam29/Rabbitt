# backend/api/crm_client.py
import logging
import requests

logger = logging.getLogger("crm-client")

class CRMClient:
    """
    Generic CRM client.
    Extend to HubSpot/Salesforce/Zoho inside /adapters folder later.
    """

    def __init__(self, base_url: str, api_key: str):
        self.base_url = base_url.rstrip("/")
        self.api_key = api_key

    # -------------------------
    # CREATE CONTACT
    # -------------------------
    def create_contact(self, contact_data: dict):
        logger.info(f"Creating CRM contact: {contact_data}")

        payload = {"properties": contact_data}

        try:
            # Placeholder: change to your real CRM endpoint
            response = requests.post(
                f"{self.base_url}/contacts",
                json=payload,
                headers={"Authorization": f"Bearer {self.api_key}"}
            )
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"CRM Contact creation failed: {e}")
            return None

    # -------------------------
    # CREATE COMPANY
    # -------------------------
    def create_company(self, company_data: dict):
        logger.info(f"Creating CRM company: {company_data}")

        try:
            response = requests.post(
                f"{self.base_url}/companies",
                json={"properties": company_data},
                headers={"Authorization": f"Bearer {self.api_key}"}
            )
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"CRM Company creation failed: {e}")
            return None

    # -------------------------
    # CREATE DEAL
    # -------------------------
    def create_deal(self, deal_data: dict):
        logger.info(f"Creating CRM deal: {deal_data}")

        try:
            response = requests.post(
                f"{self.base_url}/deals",
                json={"properties": deal_data},
                headers={"Authorization": f"Bearer {self.api_key}"}
            )
            response.raise_for_status()
            return response.json()
        except Exception as e:
            logger.error(f"CRM Deal creation failed: {e}")
            return None

