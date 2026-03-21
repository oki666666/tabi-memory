import { create } from 'zustand';
import type { Trip, Photo, Memo, TimelineMemo } from '@/types/domain';
import {
  MOCK_TRIPS,
  MOCK_PHOTOS,
  MOCK_MEMOS,
  MOCK_TIMELINE_MEMOS,
  MOCK_USER,
} from '@/constants/mockData';

type TripStore = {
  trips: Trip[];
  photos: Photo[];
  memos: Memo[];
  timelineMemos: TimelineMemo[];

  // 旅行中の旅（最初の ongoing を返す）
  ongoingTrip: () => Trip | undefined;

  // 旅を追加
  addTrip: (trip: Trip) => void;

  // 写真を追加（カメラ撮影時に呼ぶ）
  addPhoto: (photo: Photo) => void;

  // メモを追加
  addMemo: (memo: Memo) => void;
};

export const useTripStore = create<TripStore>((set, get) => ({
  trips: MOCK_TRIPS as Trip[],
  photos: MOCK_PHOTOS as Photo[],
  memos: MOCK_MEMOS as Memo[],
  timelineMemos: MOCK_TIMELINE_MEMOS as TimelineMemo[],

  ongoingTrip: () => get().trips.find((t) => t.status === 'ongoing'),

  addTrip: (trip) => set((state) => ({ trips: [trip, ...state.trips] })),

  addPhoto: (photo) => set((state) => ({ photos: [photo, ...state.photos] })),

  addMemo: (memo) => set((state) => ({ memos: [...state.memos, memo] })),
}));

// 写真オブジェクトを生成するファクトリ（カメラ画面から呼ぶ）
export function makePhoto(
  tripId: string,
  tripDay: number,
  imageUri: string,
  placeName = '撮影場所不明',
): Photo {
  const now = new Date().toISOString();
  return {
    id: `photo_${Date.now()}`,
    trip_id: tripId,
    thumbnail_url: imageUri,
    full_url: imageUri,
    taken_at: now,
    place_name: placeName,
    trip_day: tripDay,
    uploader: {
      username: MOCK_USER.username,
      avatar_color: MOCK_USER.avatar_color,
    },
  };
}

// 旅オブジェクトを生成するファクトリ（旅作成画面から呼ぶ）
export function makeTrip(params: {
  name: string;
  startDate: string;
  endDate: string;
  destination: string;
  coverUri: string | null;
}): Trip {
  const today = new Date().toISOString().slice(0, 10);
  const start = params.startDate || today;
  const status: Trip['status'] = start <= today ? 'ongoing' : 'upcoming';

  return {
    id: `trip_${Date.now()}`,
    name: params.name,
    start_date: start,
    end_date: params.endDate || start,
    destinations: params.destination ? [params.destination] : [],
    cover_url: params.coverUri,
    status,
    member_count: 1,
    current_day: status === 'ongoing' ? 1 : undefined,
    days_until: status === 'upcoming' ? 7 : undefined,
  };
}
