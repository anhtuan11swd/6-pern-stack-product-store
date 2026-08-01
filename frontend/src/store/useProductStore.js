import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:3000" : "";

const getErrorMessage = (error) =>
  error.response?.status === 429
    ? "Quá nhiều yêu cầu. Vui lòng thử lại sau."
    : "Đã xảy ra lỗi. Vui lòng thử lại.";

export const useProductStore = create((set, get) => ({
  addProduct: async () => {
    set({ error: null, loading: true });
    try {
      await axios.post(`${BASE_URL}/api/v1/products`, get().formData);
      await get().fetchProducts();
      get().resetForm();
      toast.success("Thêm sản phẩm thành công");
      return true;
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ loading: false });
    }
  },

  currentProduct: null,

  deleteProduct: async (id) => {
    set({ error: null, loading: true });
    try {
      await axios.delete(`${BASE_URL}/api/v1/products/${id}`);
      set((state) => ({
        products: state.products.filter((product) => product.id !== id),
      }));
      toast.success("Xóa sản phẩm thành công");
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message });
      toast.error(message);
    } finally {
      set({ loading: false });
    }
  },

  error: null,

  fetchProduct: async (id) => {
    set({ error: null, loading: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/v1/products/${id}`);
      const product = response.data.data;
      set({
        currentProduct: product,
        formData: {
          image: product.image,
          name: product.name,
          price: product.price,
        },
      });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ loading: false });
    }
  },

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

  resetForm: () => set({ formData: { image: "", name: "", price: "" } }),

  setFormData: (field, value) =>
    set((state) => ({ formData: { ...state.formData, [field]: value } })),

  updateProduct: async (id) => {
    set({ error: null, loading: true });
    try {
      const response = await axios.put(
        `${BASE_URL}/api/v1/products/${id}`,
        get().formData,
      );
      set({ currentProduct: response.data.data });
      toast.success("Cập nhật sản phẩm thành công");
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message });
      toast.error(message);
    } finally {
      set({ loading: false });
    }
  },
}));
