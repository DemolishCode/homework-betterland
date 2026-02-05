import axios from "axios";

const base_url = process.env.NEXT_PUBLIC_BASE_URL;
const create_product = process.env.NEXT_PUBLIC_CREATE_PRODUCT_INFO;
const update_product = process.env.NEXT_PUBLIC_UPDATE_PRODUCT_INFO;
const get_product = process.env.NEXT_PUBLIC_GET_PRODUCT_INFO;
const mchid = process.env.NEXT_PUBLIC_MCHID;
const token = process.env.NEXT_PUBLIC_TOKEN;

const api = axios.create({
    baseURL: base_url,
    headers: {
        "Authorization": token,
        "Content-Type": "application/json"
    }
});

export const productApi = {
    create: async (data) => {
        try {
            const payload = { 
                product_type: "01",
                packing_stage: "01",
                weight: 0,
                dim_w: 0,
                dim_l: 0,
                dim_h: 0,
                temperature: "0",
                product_is: "0",
                ...data,
                mchid: mchid};
            const response = await api.post(create_product, payload);
            return response.data;
        } catch (error) {
            console.log("API Error: ", error);
            throw error;
        }
    },

    update: async (data) => {
        try {
            const payload = { 
                ...data, 
                mchid: mchid 
            };
            const response = await api.post(update_product, payload);
            return response.data;
        } catch (error) {
            console.log("API Error: ", error);
            throw error;
        }
    },

    get: async ({ page = 1, limit = 10, sku = '' } = {}) => {
        try {
            const params = {
                page: page,
                limit: limit,
                mchid: mchid,
            };
            
            if (sku) {
                params.sku = sku;
            }
            
            const response = await api.get(get_product, {
                params: params
            });
            return response.data;
        } catch (error) {
            console.log("API Error: ", error);
            throw error;
        }
    }
};