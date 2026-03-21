// MapTiler Cloud で取得した API キーをここに設定してください
// https://cloud.maptiler.com/account/keys
export const MAPTILER_API_KEY = 'YOUR_MAPTILER_API_KEY';

export const MAPTILER_TILE_URL =
  `https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${MAPTILER_API_KEY}`;
