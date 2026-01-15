import { useEffect, useMemo, useState } from "react";

export type AttendanceStatus =
  | "NOT_CHECKED_IN"
  | "WORKING"
  | "ON_BREAK"
  | "COMPLETED"
  | "ABSENT";

export type AttendanceRecord = {
  agentId: string;
  name: string;
  shift: string;
  checkIn?: string;
  checkOut?: string;
  breakIn?: string;
  breakOut?: string;
  status: AttendanceStatus;
};

function deriveStatus(r: AttendanceRecord): AttendanceStatus {
  if (!r.checkIn) return "NOT_CHECKED_IN";
  if (r.checkIn && !r.checkOut && r.breakIn && !r.breakOut) return "ON_BREAK";
  if (r.checkIn && !r.checkOut) return "WORKING";
  if (r.checkOut) return "COMPLETED";
  return "ABSENT";
}

export default function useMain() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const now = new Date().toISOString();

    setRecords([
      {
        agentId: "CSA001",
        name: "Aina Rahman",
        shift: "09:00 - 18:00",
        checkIn: now,
        status: "WORKING",
      },
      {
        agentId: "CSA002",
        name: "Daniel Lee",
        shift: "10:00 - 19:00",
        checkIn: now,
        breakIn: now,
        status: "ON_BREAK",
      },
      {
        agentId: "CSA003",
        name: "Siti Noor",
        shift: "08:00 - 17:00",
        checkIn: now,
        checkOut: now,
        status: "COMPLETED",
      },
    ]);

    setLoading(false);
  }, []);

  const summary = useMemo(() => {
    const total = records.length;
    const working = records.filter((r) => deriveStatus(r) === "WORKING").length;
    const onBreak = records.filter(
      (r) => deriveStatus(r) === "ON_BREAK"
    ).length;
    const completed = records.filter(
      (r) => deriveStatus(r) === "COMPLETED"
    ).length;
    const notCheckedIn = records.filter(
      (r) => deriveStatus(r) === "NOT_CHECKED_IN"
    ).length;

    return {
      total,
      working,
      onBreak,
      completed,
      notCheckedIn,
    };
  }, [records]);

  const attendance = useMemo(
    () =>
      records.map((r) => ({
        ...r,
        status: deriveStatus(r),
      })),
    [records]
  );

  return {
    loading,
    attendance,
    summary,
  };
}
