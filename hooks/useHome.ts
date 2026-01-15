import { useEffect, useMemo, useState } from "react";

export type NewsPriority = "NORMAL" | "IMPORTANT" | "CRITICAL";

export const NEWS_PRIORITY_COLOR: Record<NewsPriority, string> = {
  CRITICAL: "#EF4444",
  IMPORTANT: "#F59E0B",
  NORMAL: "#10B981",
};

export type NewsFlash = {
  id: string;
  title: string;
  body: string;
  date: string;
  priority: NewsPriority;
  byDepartment: string;
  by: string;
};

export type UserProfile = {
  name: string;
  role: string;
  initials: string;
};

export type DayStatus =
  | "NOT_CHECKED_IN"
  | "WORKING"
  | "ON_LEAVE"
  | "COMPLETED"
  | "PUBLIC_HOLIDAY"
  | "OFF_DAY"
  | "REST_DAY";


function formatToday() {
  return new Date().toLocaleDateString("en-MY", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}


export default function useHome() {
  const today = useMemo(formatToday, []);
  const greeting = useMemo(getGreeting, []);

  const user: UserProfile = useMemo(
    () => ({
      name: "John Doe",
      role: "Software Engineer",
      initials: "JD",
    }),
    []
  );

  const dayStatus: DayStatus = "WORKING";

  const [activeBookings] = useState([
    { id: "1", room: "Meeting Room A", Tag: "Upcoming" },
    { id: "2", room: "Conference Room", Tag: "Upcoming" },
  ]);

  const [newsFlash, setNewsFlash] = useState<NewsFlash[]>([]);

  useEffect(() => {
    setNewsFlash([
      {
        id: "1",
        title: "System Maintenance",
        body: "Scheduled maintenance tonight at 11 PM.",
        date: new Date().toISOString(),
        priority: "IMPORTANT",
        byDepartment: "IT",
        by: "Admin",
      },
      {
        id: "2",
        title: "Fire Drill",
        body: "Fire drill scheduled this Friday.",
        date: new Date().toISOString(),
        priority: "NORMAL",
        byDepartment: "HR",
        by: "HR Team",
      },
    ]);
  }, []);

  return {
    today,
    greeting,
    user,
    attendance: null,
    loading: false,
    dayStatus,
    activeBookings,
    newsFlash,
    NEWS_PRIORITY_COLOR,
  };
}
