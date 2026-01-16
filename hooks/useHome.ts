import { useEffect, useMemo, useState } from "react";

export type Balance = {
  label: string;
  value: string;
  unit?: string;
};

export type Usage = {
  type: "data" | "call" | "sms";
  used: number;
  total: number;
  unit: string;
};

export type Plan = {
  name: string;
  expiryDate: string;
  balances: Balance[];
  usages: Usage[];
};

export type Announcement = {
  id: string;
  title: string;
  description: string;
  date: string;
};

export type QuickAction = {
  id: string;
  label: string;
  icon: string;
};

export type HomeData = {
  msisdn: string;
  status: "active" | "suspended";
  plan: Plan;
  announcements: Announcement[];
  quickActions: QuickAction[];
};

const HOME_DATA: HomeData = {
  msisdn: "012-345 6789",
  status: "active",
  plan: {
    name: "Unlimited Max 5G",
    expiryDate: "2026-03-31",
    balances: [
      { label: "Data", value: "Unlimited" },
      { label: "Calls", value: "500", unit: "mins" },
      { label: "SMS", value: "200", unit: "sms" },
    ],
    usages: [
      { type: "data", used: 45, total: 100, unit: "GB" },
      { type: "call", used: 120, total: 500, unit: "mins" },
      { type: "sms", used: 40, total: 200, unit: "sms" },
    ],
  },
  announcements: [
    {
      id: "1",
      title: "Network Maintenance",
      description: "Scheduled maintenance on 20 Jan 2026, 1AM–5AM.",
      date: "2026-01-18",
    },
    {
      id: "2",
      title: "New Roaming Pass",
      description: "Roam in 30+ countries with new roaming passes.",
      date: "2026-01-10",
    },
    {
      id: "3",
      title: "Network Maintenance",
      description: "Scheduled maintenance on 20 Jan 2026, 1AM–5AM.",
      date: "2026-01-18",
    },
    {
      id: "4",
      title: "New Roaming Pass",
      description: "Roam in 30+ countries with new roaming passes.",
      date: "2026-01-10",
    },
    {
      id: "5",
      title: "Network Maintenance",
      description: "Scheduled maintenance on 20 Jan 2026, 1AM–5AM.",
      date: "2026-01-18",
    },
    {
      id: "6",
      title: "New Roaming Pass",
      description: "Roam in 30+ countries with new roaming passes.",
      date: "2026-01-10",
    },
  ],
  quickActions: [
    { id: "topup", label: "Top Up", icon: "plus" },
    { id: "addons", label: "Add-ons", icon: "shopping-bag" },
    { id: "livechat", label: "Live Chat", icon: "message-circle" },
    { id: "usage", label: "Usage", icon: "bar-chart" },
  ],
};

type UseHomeOptions = {
  simulate?: boolean;
  delay?: number;
};

export default function useHome({
  simulate = true,
  delay = 800,
}: UseHomeOptions = {}) {
  const [data, setData] = useState<HomeData | null>(
    simulate ? null : HOME_DATA
  );
  const [loading, setLoading] = useState(simulate);

  useEffect(() => {
    if (!simulate) return;

    const t = setTimeout(() => {
      setData(HOME_DATA);
      setLoading(false);
    }, delay);

    return () => clearTimeout(t);
  }, [simulate, delay]);

  const isActive = useMemo(() => data?.status === "active", [data]);

  return {
    loading,
    data,
    isActive,
  };
}
