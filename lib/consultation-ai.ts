type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function generateDoctorReply(
  specialty: string,
  userMessage: string,
  history: ChatMessage[]
): string {
  const trimmed = userMessage.trim();
  if (!trimmed) {
    return `Hello, I'm your ${specialty}. Please describe your symptoms or health concern.`;
  }

  const lower = trimmed.toLowerCase();
  const isGreeting = /^(hi|hello|hey)\b/.test(lower);

  if (isGreeting && history.length <= 1) {
    return `Hello, I'm your ${specialty}. I'm here to help. What symptoms are you experiencing today?`;
  }

  if (/(pain|hurt|ache|fever|cough|rash|tired|anxiety|stress)/.test(lower)) {
    return `Thank you for sharing that. As your ${specialty}, I'd like to know how long you've had these symptoms and whether anything makes them better or worse.`;
  }

  if (/(how long|since|days|weeks)/.test(lower)) {
    return `That's helpful context. Based on what you've told me so far, I recommend monitoring your symptoms closely. If they worsen, please seek in-person medical care immediately.`;
  }

  return `I understand. From a ${specialty} perspective, your concern deserves careful attention. Could you share any medications you're currently taking or relevant medical history?`;
}
