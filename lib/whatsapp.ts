import twilio from 'twilio';

// Twilio credentials from Environment Variables
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromPhone = process.env.TWILIO_PHONE_NUMBER; // Usually 'whatsapp:+14155238886' for sandbox
const ownerPhone = process.env.OWNER_WHATSAPP_NUMBER; // e.g. 'whatsapp:+919876543210'

const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

export async function sendWhatsAppNotification(details: {
  name: string;
  phone: string;
  propertyName: string;
  message: string;
}) {
  const body = `*New Inquiry for ${details.propertyName}*
👤 *Name*: ${details.name}
📞 *Contact*: ${details.phone}
💬 *Message*: ${details.message}
  
_Please contact the client immediately._`;

  if (client && fromPhone && ownerPhone) {
    try {
      await client.messages.create({
        body,
        from: fromPhone.startsWith('whatsapp:') ? fromPhone : `whatsapp:${fromPhone}`,
        to: ownerPhone.startsWith('whatsapp:') ? ownerPhone : `whatsapp:${ownerPhone}`,
      });
      console.log('WhatsApp notification sent via Twilio.');
      return true;
    } catch (error) {
      console.error('Failed to send WhatsApp via Twilio:', error);
      return false;
    }
  } else {
    // Fallback/Development: Log the message if credentials are missing
    console.log('--- WHATSAPP NOTIFICATION (SIMULATED) ---');
    console.log(`TO: ${ownerPhone || 'Owner'}`);
    console.log(body);
    console.log('-----------------------------------------');
    console.log('TIP: Add TWILIO credentials to .env.local to enable real WhatsApp messages.');
    return true;
  }
}
