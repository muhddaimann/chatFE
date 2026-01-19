import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView } from "react-native";

export type MessageStatus = "sending" | "sent" | "delivered" | "read";
export type ChatRole = "customer" | "agent" | "system";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  message: string;
  timestamp: string;
  status?: MessageStatus;
};

export type UseChatOptions<T extends ChatMessage> = {
  initialMessages?: T[];
  autoScroll?: boolean;
  simulateAgent?: boolean;
};

export default function useChat<T extends ChatMessage>({
  initialMessages = [],
  autoScroll = false,
  simulateAgent = false,
}: UseChatOptions<T>) {
  const scrollRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<T[]>(initialMessages);
  const [isNearBottom, setIsNearBottom] = useState(true);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  const scrollToBottom = useCallback((animated = true) => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollToEnd({ animated });
    });
  }, []);

  const onScroll = useCallback((y: number, h: number, c: number) => {
    const threshold = 120;
    setIsNearBottom(y + h >= c - threshold);
  }, []);

  useEffect(() => {
    if (autoScroll && isNearBottom) {
      scrollToBottom();
    }
  }, [messages.length, autoScroll, scrollToBottom, isNearBottom]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      const newId = `c-${Date.now()}`;
      const msg: T = {
        id: newId,
        role: "customer",
        message: text,
        timestamp: new Date().toISOString(),
        status: "sending",
      } as T;

      setMessages((prevMessages) => [...prevMessages, msg]);

      // Simulate network latency for updating message status
      setTimeout(() => {
        setMessages((currentMessages) =>
          currentMessages.map((m) =>
            m.id === newId ? { ...m, status: "sent" } : m
          )
        );

        // Simulate agent reply after message is marked as "sent"
        if (simulateAgent) {
          setIsTyping(true);
          setTimeout(() => {
            const reply: T = {
              id: `a-${Date.now()}`,
              role: "agent",
              message: "Thanks for reaching out. Let me check this for you.",
              timestamp: new Date().toISOString(),
            } as T;
            setMessages((prev) => [...prev, reply]);
            setIsTyping(false);
          }, 1200);
        }
      }, 800);
    },
    [simulateAgent]
  );

  const lastMessage = useMemo(() => messages[messages.length - 1], [messages]);

  return {
    messages,
    lastMessage,
    isTyping,
    scrollRef,
    sendMessage,
    scrollToBottom,
    onScroll,
    isNearBottom,
  };
}
