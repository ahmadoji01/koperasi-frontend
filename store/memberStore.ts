import { create } from 'zustand';
import { Member } from '@/types';

interface MemberState {
  members: Member[];
  selectedMember: Member | null;
  setMembers: (members: Member[]) => void;
  setSelectedMember: (member: Member | null) => void;
  addMember: (member: Member) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
}

export const useMemberStore = create<MemberState>((set) => ({
  members: [],
  selectedMember: null,

  setMembers: (members) => set({ members }),

  setSelectedMember: (member) => set({ selectedMember: member }),

  addMember: (member) =>
    set((state) => ({
      members: [...state.members, member],
    })),

  updateMember: (id, updatedData) =>
    set((state) => ({
      members: state.members.map((m) =>
        m.id === id ? { ...m, ...updatedData } : m
      ),
    })),
}));