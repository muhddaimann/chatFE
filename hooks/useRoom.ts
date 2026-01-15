import { useEffect, useMemo, useState } from "react";

export type TimeSlot = {
  time: string;
  status: "Available" | "Booked";
};

export type RoomUi = {
  id: string;
  name: string;
  capacity: number;
  slots: TimeSlot[];
};

export type LevelGroup = {
  level: string;
  rooms: RoomUi[];
};

export type TowerGroup = {
  tower: string;
  levels: LevelGroup[];
};

type Room = {
  room_id: number;
  Room_Name: string;
  Capacity: number;
  Tower: string;
  Level: string;
};

export default function useRooms(date: string) {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setRooms([
      {
        room_id: 1,
        Room_Name: "Meeting Room A",
        Capacity: 8,
        Tower: "Tower A",
        Level: "Level 1",
      },
      {
        room_id: 2,
        Room_Name: "Conference Room",
        Capacity: 12,
        Tower: "Tower A",
        Level: "Level 2",
      },
      {
        room_id: 3,
        Room_Name: "Discussion Room",
        Capacity: 6,
        Tower: "Tower B",
        Level: "Level 1",
      },
    ]);
    setLoading(false);
  }, [date]);

  const towers = useMemo<TowerGroup[]>(() => {
    const map = new Map<string, Map<string, RoomUi[]>>();

    rooms.forEach((r) => {
      const roomKey = String(r.room_id);

      if (!map.has(r.Tower)) map.set(r.Tower, new Map());
      const levelMap = map.get(r.Tower)!;
      if (!levelMap.has(r.Level)) levelMap.set(r.Level, []);

      levelMap.get(r.Level)!.push({
        id: roomKey,
        name: r.Room_Name,
        capacity: r.Capacity,
        slots: [
          { time: "09:00", status: "Available" },
          { time: "10:00", status: "Booked" },
          { time: "11:00", status: "Available" },
          { time: "14:00", status: "Available" },
        ],
      });
    });

    return Array.from(map.entries()).map(([tower, levels]) => ({
      tower,
      levels: Array.from(levels.entries()).map(([level, rooms]) => ({
        level,
        rooms,
      })),
    }));
  }, [rooms]);

  return { towers, loading };
}
