import { useEffect, useMemo, useState } from "react";

type StaffResponse = {
  staff_id?: string;
  full_name?: string;
  nick_name?: string;
  role?: string;
  department?: string;
  email?: string;
  contact_no?: string;
  address1?: string;
  address2?: string;
  address3?: string;
  join_date?: string;
};

function formatJoinDate(dt?: string) {
  if (!dt) return "";
  const d = new Date(dt);
  if (isNaN(d.getTime())) return dt;
  return d.toLocaleDateString("en-MY", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function useSettings() {
  const [staff, setStaff] = useState<StaffResponse | null>(null);
  const [form, setForm] = useState<Partial<StaffResponse> | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    setStaff({
      staff_id: "CSA-0001",
      full_name: "Johnathan Doe",
      nick_name: "John",
      role: "Customer Service Agent",
      department: "Customer Support",
      email: "john.doe@email.com",
      contact_no: "0123456789",
      address1: "No. 12, Jalan Teknologi",
      address2: "Taman Inovasi",
      address3: "63000 Cyberjaya, Selangor",
      join_date: "2023-01-15",
    });

    setLoading(false);
  }, []);

  useEffect(() => {
    if (staff) {
      setForm({
        nick_name: staff.nick_name,
        email: staff.email,
        contact_no: staff.contact_no,
        address1: staff.address1,
        address2: staff.address2,
        address3: staff.address3,
      });
    }
  }, [staff]);

  const updateField = (key: keyof StaffResponse, value: any) => {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const saveProfile = async () => {
    if (!form || !staff) return;

    try {
      setSaving(true);
      setError(null);
      setStaff({ ...staff, ...form });
    } catch (e: any) {
      setError(e.message ?? "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const hasChanges = useMemo(() => {
    if (!staff || !form) return false;
    return Object.keys(form).some(
      (k) => form[k as keyof StaffResponse] !== staff[k as keyof StaffResponse]
    );
  }, [form, staff]);

  const staffWithFormattedDate = useMemo(() => {
    if (!staff) return null;
    return {
      ...staff,
      join_date_formatted: formatJoinDate(staff.join_date),
    };
  }, [staff]);

  return {
    staff: staffWithFormattedDate,
    form,
    loading,
    saving,
    error,
    hasChanges,
    updateField,
    saveProfile,
  };
}
