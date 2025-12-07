import { create } from "zustand";

export const useAuthStore = create((set, get) => ({
    authUser: {name: "john", age: 23},
    isLoggedIn: false
}))