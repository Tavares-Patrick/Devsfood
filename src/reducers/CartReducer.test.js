import reducer from './CartReducer';

describe('CartReducer', () => {
    const product = { id: 1, name: 'Hambúrguer', price: 12.5 };

    it('adiciona um produto sem alterar o estado anterior', () => {
        const originalState = { products: [] };
        const nextState = reducer(originalState, {
            type: 'ADD_PRODUCT',
            payload: { data: product, qt: 2 }
        });

        expect(nextState.products).toEqual([{ ...product, qt: 2 }]);
        expect(originalState.products).toEqual([]);
    });

    it('soma a quantidade de um produto já existente de forma imutável', () => {
        const originalState = { products: [{ ...product, qt: 1 }] };
        const nextState = reducer(originalState, {
            type: 'ADD_PRODUCT',
            payload: { data: product, qt: 2 }
        });

        expect(nextState.products[0].qt).toBe(3);
        expect(originalState.products[0].qt).toBe(1);
        expect(nextState.products[0]).not.toBe(originalState.products[0]);
    });

    it('incrementa e remove produtos quando a quantidade chega a zero', () => {
        const state = { products: [{ ...product, qt: 1 }] };
        const incremented = reducer(state, {
            type: 'CHANGE_PRODUCT',
            payload: { key: 0, type: '+' }
        });
        const removed = reducer(incremented, {
            type: 'CHANGE_PRODUCT',
            payload: { key: 0, type: '-' }
        });
        const empty = reducer(removed, {
            type: 'CHANGE_PRODUCT',
            payload: { key: 0, type: '-' }
        });

        expect(incremented.products[0].qt).toBe(2);
        expect(state.products[0].qt).toBe(1);
        expect(empty.products).toEqual([]);
    });

    it('ignora ações inválidas sem alterar o estado', () => {
        const state = { products: [{ ...product, qt: 1 }] };

        expect(reducer(state, { type: 'ADD_PRODUCT', payload: { qt: 1 } })).toBe(state);
        expect(reducer(state, { type: 'CHANGE_PRODUCT', payload: { key: 9, type: '+' } })).toBe(state);
    });
});
