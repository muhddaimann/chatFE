import { useEffect, useState } from "react";

export type CustomerMessage = {
  id: string;
  role: "customer" | "agent";
  text: string;
  timestamp: string;
};

export type UseCustomerState = {
  messages: CustomerMessage[];
  loading: boolean;
  connecting: boolean;
  isTyping: boolean;
  sendMessage: (text: string) => void;
};

export default function useCustomer(): UseCustomerState {
  const [messages, setMessages] = useState<CustomerMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const connectTimer = setTimeout(() => {
      setConnecting(false);
      setLoading(false);

      setMessages([
        {
          id: `a-${Date.now()}`,
          role: "agent",
          text: "Hi! You’re now connected to live support.",
          timestamp: new Date().toISOString(),
        },
      ]);
    }, 1200);

    return () => clearTimeout(connectTimer);
  }, []);

  const sendMessage = (text: string) => {
    const now = new Date().toISOString();

    setMessages((m) => [
      ...m,
      {
        id: `c-${Date.now()}`,
        role: "customer",
        text,
        timestamp: now,
      },
    ]);

    setIsTyping(true);

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: "agent",
          text: "Thanks for reaching out. Let me check this for you.",
          timestamp: new Date().toISOString(),
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  return {
    messages,
    loading,
    connecting,
    isTyping,
    sendMessage,
  };
}
