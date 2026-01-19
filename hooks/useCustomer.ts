import { useEffect, useMemo, useRef, useState } from "react";

/* =========================
   Types
========================= */

export type ChatRole = "customer" | "agent" | "system";
export type ChatStatus = "active" | "ended" | "waiting";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  message: string;
  timestamp: string;
  delivered?: boolean;
  read?: boolean;
};

export type AgentProfile = {
  id: string;
  name: string;
  department: string;
  avatar?: string;
};

export type CustomerProfile = {
  id: string;
  name: string;
  msisdn: string;
};

export type ChatSession = {
  sessionId: string;
  status: ChatStatus;
  startedAt: string;
  agent: AgentProfile;
  customer: CustomerProfile;
  messages: ChatMessage[];
};

/* =========================
   Dummy Data
========================= */

const CHAT_DATA: ChatSession = {
  sessionId: "chat-001",
  status: "active",
  startedAt: "2026-01-18T10:32:00Z",
  customer: {
    id: "cust-001",
    name: "Ahmad Z.",
    msisdn: "012-345 6789",
  },
  agent: {
    id: "agent-012",
    name: "Siti Aisyah",
    department: "Network Support",
  },
  messages: [
    {
      id: "m1",
      role: "system",
      message: "You are now connected to a support agent.",
      timestamp: "2026-01-18T10:32:05Z",
    },
    {
      id: "m2",
      role: "agent",
      message:
        "Hi Ahmad, I’m Siti from Network Support. How can I help you today?",
      timestamp: "2026-01-18T10:32:20Z",
    },
    {
      id: "m3",
      role: "customer",
      message:
        "My mobile data is extremely slow, especially at night. I can’t even load videos.",
      timestamp: "2026-01-18T10:33:10Z",
    },
    {
      id: "m4",
      role: "agent",
      message:
        "Thanks for reporting this. I’m checking the network condition around your area now.",
      timestamp: "2026-01-18T10:33:40Z",
    },
    {
      id: "m5",
      role: "agent",
      message:
        "There is high congestion during peak hours. We are working on optimization. Meanwhile, please try toggling airplane mode.",
      timestamp: "2026-01-18T10:34:30Z",
    },
  ],
};

/* =========================
   Utils
========================= */

const genId = () => Math.random().toString(36).slice(2);

const now = () => new Date().toISOString();

const randomDelay = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min)) + min;

/* =========================
   Hook
========================= */

type UseCustomerChatOptions = {
  simulate?: boolean;
  minDelay?: number;
  maxDelay?: number;
};

export default function useCustomer({
  simulate = true,
  minDelay = 400,
  maxDelay = 1400,
}: UseCustomerChatOptions = {}) {
  const [data, setData] = useState<ChatSession | null>(
    simulate ? null : CHAT_DATA
  );
  const [loading, setLoading] = useState(simulate);
  const [isAgentTyping, setIsAgentTyping] = useState(false);

  const timers = useRef<NodeJS.Timeout[]>([]);

  /* -------- initial playback -------- */

  useEffect(() => {
    if (!simulate) return;

    setLoading(true);
    setIsAgentTyping(false);
    setData({ ...CHAT_DATA, messages: [] });

    CHAT_DATA.messages.forEach((msg, index) => {
      const t = setTimeout(() => {
        setData((prev) =>
          prev
            ? {
                ...prev,
                messages: [...prev.messages, msg],
              }
            : null
        );

        if (msg.role === "customer") setIsAgentTyping(true);
        if (msg.role === "agent") setIsAgentTyping(false);

        if (index === CHAT_DATA.messages.length - 1) {
          setLoading(false);
        }
      }, randomDelay(minDelay, maxDelay) * (index + 1));

      timers.current.push(t);
    });

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [simulate, minDelay, maxDelay]);

  /* -------- send customer message -------- */

  const sendCustomerMessage = (text: string) => {
    const customerMsg: ChatMessage = {
      id: genId(),
      role: "customer",
      message: text,
      timestamp: now(),
      delivered: true,
      read: true,
    };

    setData((prev) =>
      prev ? { ...prev, messages: [...prev.messages, customerMsg] } : prev
    );

    setIsAgentTyping(true);

    const t = setTimeout(() => {
      const agentMsg: ChatMessage = {
        id: genId(),
        role: "agent",
        message:
          "Thanks for the update. I’m checking this further and will get back to you shortly.",
        timestamp: now(),
        delivered: true,
      };

      setData((prev) =>
        prev ? { ...prev, messages: [...prev.messages, agentMsg] } : prev
      );

      setIsAgentTyping(false);
    }, randomDelay(minDelay + 400, maxDelay + 600));

    timers.current.push(t);
  };

  /* -------- derived -------- */

  const lastMessage = useMemo(() => {
    if (!data || data.messages.length === 0) return undefined;
    return data.messages[data.messages.length - 1];
  }, [data]);

  return {
    loading,
    data,
    lastMessage,
    isAgentTyping,
    sendCustomerMessage,
  };
}
