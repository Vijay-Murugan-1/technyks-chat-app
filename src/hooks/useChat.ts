import { useState } from 'react';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export function useChat() {
  const [history, setHistory] = useState<Message[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setHistory((prev) => [...prev, userMessage]);
    setMessage('');
    setLoading(true);
    setError(null);

    // Simulate bot response
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "This is a mock response from the AI assistant. I'm built with React and Tailwind CSS!",
        sender: 'bot'
      };
      setHistory((prev) => [...prev, botMessage]);
    } catch (err) {
      setError("Failed to get response");
    } finally {
      setLoading(false);
    }
  };

  return {
    history,
    message,
    setMessage,
    loading,
    error,
    sendMessage
  };
}
