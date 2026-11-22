/**
 * KP24 Interior — Direct Frontend Email Notification Config (Web3Forms — Free up to 250 enquiries/month)
 *
 * HOW TO ACTIVATE FOR kp24interiorpune@gmail.com:
 * 1. Go to https://web3forms.com
 * 2. Enter kp24interiorpune@gmail.com and click "Create Access Key".
 * 3. Copy the Access Key sent to kp24interiorpune@gmail.com and paste it inside `web3FormsAccessKey` below.
 */
export const EMAIL_CONFIG = {
  /** Target studio inbox that receives all website enquiry submissions */
  recipientEmail: 'kp24interiorpune@gmail.com',

  /** Paste the Web3Forms Access Key generated for kp24interiorpune@gmail.com */
  web3FormsAccessKey: '08d3fdc8-170b-45bc-92a0-1b02d313bacf',

  /** Sender label shown in Gmail inbox */
  senderName: 'KP24 Interior Website',
};

export function isWeb3FormsConfigured(): boolean {
  const key = EMAIL_CONFIG.web3FormsAccessKey.trim();
  return key.length > 10 && !key.includes('YOUR_');
}
