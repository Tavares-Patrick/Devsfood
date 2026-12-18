const initialState = {
  products: [],
  address: [],
  discount: 0,
  delivery: 0,
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      const data = action.payload && action.payload.data;
      const quantity = Number(action.payload && action.payload.qt);
      if (!data || !Number.isFinite(quantity) || quantity <= 0) {
        return state;
      }

      const index = state.products.findIndex(item => item.id === data.id);

      if (index > -1) {
        const products = state.products.map((item, itemIndex) => (
          itemIndex === index ? { ...item, qt: item.qt + quantity } : item
        ));
        return { ...state, products };
      }

      return { ...state, products: [...state.products, { ...data, qt: quantity }] };
    }

    case 'CHANGE_PRODUCT': {
      const key = action.payload && action.payload.key;
      const type = action.payload && action.payload.type;
      if (!Number.isInteger(key) || key < 0 || key >= state.products.length) {
        return state;
      }

      if (type !== '+' && type !== '-') {
        return state;
      }

      const currentProduct = state.products[key];
      const quantity = currentProduct.qt + (type === '+' ? 1 : -1);
      const products = quantity <= 0
        ? state.products.filter((_, index) => index !== key)
        : state.products.map((item, index) => (
          index === key ? { ...item, qt: quantity } : item
        ));

      return { ...state, products };
    }

    default:
      return state;
  }
}
