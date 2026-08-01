import axios from "axios";
import { create } from "zustand";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

const getErrorMessage = (error) =>
  error.response?.status === 429
    ? "Quá nhiều yêu cầu. Vui lòng thử lại sau."
    : "Đã xảy ra lỗi. Vui lòng thử lại.";

export const useProductStore = create((set) => ({
  addProduct: async (product) => {
    set({ error: null, loading: true });
    try {
      const response = await axios.post(`${BASE_URL}/api/v1/products`, product);
      set((state) => ({ products: [response.data.data, ...state.products] }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },

  deleteProduct: async (id) => {
    set({ error: null, loading: true });
    try {
      await axios.delete(`${BASE_URL}/api/v1/products/${id}`);
      set((state) => ({
        products: state.products.filter((product) => product.id !== id),
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
  error: null,

  fetchProducts: async () => {
    set({ error: null, loading: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/v1/products`);
      set({ products: response.data.data });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },
  formData: {
    image: "",
    name: "",
    price: "",
  },
  loading: false,
  products: [],
}));
