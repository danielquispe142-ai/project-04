interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
export const sendEmail = async (payload: EmailPayload) => {
  try {
    const response = await fetch(`${API_URL}/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error al enviar el correo');
    }

    return await response.json();
  } catch (error) {
    console.error("Error en emailService:", error);
    throw error;
  }
};