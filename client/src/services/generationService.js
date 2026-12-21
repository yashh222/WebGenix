import Cookies from 'js-cookie';

const API_URL = (import.meta.env.VITE_API_URL || '')
  .replace(/\/api\/?$/, '')
  .replace(/\/$/, '');

const generateCode = async (projectId, prompt) => {
  const token = Cookies.get('token');
  const response = await fetch(`${API_URL}/api/generate/${projectId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ prompt }),
  });

  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.message || 'Code generation failed.');
    error.response = { data: result };
    throw error;
  }

  return result.data;
};

export { generateCode };
