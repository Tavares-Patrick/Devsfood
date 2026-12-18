const BASE = 'https://api.b7web.com.br/devsfood/api';

const request = async (url) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Falha na API (${response.status}).`);
    }

    return response.json();
};

const api = {
    getCategories: async () => {
        return request(`${BASE}/categories`);
    },
    getProducts: async (category, page, search) => {
        const fields = {};
        if(category !== 0) {
            fields.category = category;
        }
        if(page > 0) {
            fields.page = page;
        }
        if(search !== '') {
            fields.search = search;
        }
        const queryString = new URLSearchParams(fields).toString();
        const url = `${BASE}/products${queryString ? `?${queryString}` : ''}`;
        return request(url);
    }
};

export default api;