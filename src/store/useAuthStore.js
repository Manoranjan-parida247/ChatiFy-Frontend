import { axiosInstance } from "../lib/axios.js"
import { create } from "zustand";
import toast from "react-hot-toast";


export const useAuthStore = create((set, get) => ({
    authUser: null,
    isCheckingAuth: true,
    isSigningUp: false,
    isLoggingIn: false,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get("/auth/check");
            // console.log("User signup", res.data);
            set({ authUser: res.data.data })

        } catch (error) {
            // console.log("Error in authCheck:", error);
            // console.log("API Error Response:", error.response?.data);
            set({ authUser: null })
        } finally {
            set({ isCheckingAuth: false })
        }
    },

    signup: async (data) => {
        set({ isSigningUp: true });

        try {
            const res = await axiosInstance.post("/auth/signup", data);
            set({ authUser: res?.data?.data });

            toast.success("Account created successfully!");
        } catch (error) {
            // todo: proper error message
            toast.error(error.response.data.error);
        } finally {
            set({ isSigningUp: false });
        }
    },
    login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data.data  });

      toast.success("Logged in successfully");
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Error logging out");
      console.log("Logout error:", error);
    }
  },

  updateProfile: async (data) => {
    // todo: add loading state
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authUser: res.data.data });
      toast.success("Profile updated successfully");
    } catch (error) {
      console.log("Error in update profile:", error.response.data);
      toast.error(error.response.data.message);
    }
  },
}))