import { create } from 'zustand'

interface VideoFile {
  file: File,
  url: string
}

interface VideoFileStore {
  files: VideoFile[]
  setFiles: (val: VideoFile[]) => void
}

export const useVideoFileStore = create<VideoFileStore>((set) => ({
  files: [] as VideoFile[],
  setFiles: (val: VideoFile[]) => set({
    files: val
  })
}));