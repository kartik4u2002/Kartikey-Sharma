const CONTACT_API_URL = (import.meta.env.VITE_CONTACT_API_URL || '').trim();

export function isContactBackendConfigured() {
  return Boolean(CONTACT_API_URL);
}

export async function submitContactMessage(payload) {
  if (!CONTACT_API_URL) {
    return {
      ok: false,
      configured: false,
      message:
        'Contact backend is not configured yet. Please reach out directly via email or LinkedIn.',
    };
  }

  const response = await fetch(CONTACT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      website: payload.website || '',
    }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const detail =
      data?.detail ||
      data?.message ||
      'Unable to send message right now. Please try emailing directly.';
    return {
      ok: false,
      configured: true,
      message: detail,
    };
  }

  return {
    ok: true,
    configured: true,
    message: data?.message || 'Thank you! Your message has been delivered.',
  };
}
