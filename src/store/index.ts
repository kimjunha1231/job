// 상태 관리 스토어 (Zustand, Redux 등 사용 시)
export interface AppState {
  user: any | null
  theme: 'light' | 'dark'
  isLoading: boolean
}

// 기본 상태
export const initialState: AppState = {
  user: null,
  theme: 'light',
  isLoading: false,
}
