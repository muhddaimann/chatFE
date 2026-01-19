import { useEffect, useState } from "react";

export type AgentMessage = {
  id: string;
  role: "customer" | "agent";
  text: string;
  timestamp: string;
};

export type UseAgentState = {
  messages: AgentMessage[];
  loading: boolean;
  connecting: boolean;
  isCustomerTyping: boolean;
  sendMessage: (text: string) => void;
};

export default function useAgent(): UseAgentState {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(true);
  const [isCustomerTyping, setIsCustomerTyping] = useState(false);

  useEffect(() => {
    const connectTimer = setTimeout(() => {
      setConnecting(false);
      setLoading(false);

      setMessages([
        {
          id: `c-${Date.now()}`,
          role: "customer",
          text: "Hi, I need help with my plan.",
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
        id: `a-${Date.now()}`,
        role: "agent",
        text,
        timestamp: now,
      },
    ]);

    setIsCustomerTyping(true);

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `c-${Date.now()}`,
          role: "customer",
          text: "Sure, take your time 👍",
          timestamp: new Date().toISOString(),
        },
      ]);
      setIsCustomerTyping(false);
    }, 1200);
  };

  return {
    messages,
    loading,
    connecting,
    isCustomerTyping,
    sendMessage,
  };
}
