import { createSelector } from "@reduxjs/toolkit";

export const selectItems = (state) => state.products.items;
export const selectLoading = (state) => state.products.loading;
export const selectSearch = (state) => state.products.search;
export const selectIds = (state) => state.cart.ids;

export const selectFilteredProducts = createSelector(
  [selectItems, selectSearch],
  (items, search) => {
    return items.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()),
    );
  },
);

export const selectCartProducts = createSelector(
  [selectIds, selectItems],
  (ids, items) => {
    return items.filter((item) => ids.includes(item.id));
  },
);

export const selectCartTotal = createSelector(
  [selectCartProducts],
  (cartProducts) => {
    return cartProducts.reduce(
      (initialValue, product) => initialValue + product.price,
      0,
    );
  },
);
