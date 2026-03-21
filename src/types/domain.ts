export type TripStatus = 'upcoming' | 'ongoing' | 'finished';

export type Member = {
  username: string;
  avatar_color: string;
};

export type Trip = {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  destinations: string[];
  cover_url: string | null;
  status: TripStatus;
  member_count: number;
  current_day?: number;
  days_until?: number;
};

export type Photo = {
  id: string;
  trip_id: string;
  thumbnail_url: string;
  full_url: string;
  taken_at: string;
  place_name: string;
  trip_day: number;
  uploader: Member;
  latitude?: number;
  longitude?: number;
};

export type Memo = {
  id: string;
  photo_id: string;
  author: Member;
  text: string;
  likes: number;
};

export type TimelineMemo = {
  id: string;
  trip_id: string;
  author: Member;
  text: string;
  memo_at: string;
};
