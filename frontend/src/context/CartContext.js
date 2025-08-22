import React, { createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const queryClient = useQueryClient();

  // Fetch cart data
  const { data: cart, isLoading, error } = useQuery(
    'cart',
    async () => {
      const response = await axios.get('/cart/');
      return response.data;
    },
    {
      retry: false,
      refetchOnWindowFocus: false,
      enabled: false // We'll manually trigger this when needed
    }
  );

  // Add item to cart
  const addToCartMutation = useMutation(
    async ({ productId, quantity = 1 }) => {
      const response = await axios.post('/cart/items', {
        product_id: productId,
        quantity
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        toast.success('Added to cart!');
      },
      onError: (error) => {
        const message = error.response?.data?.detail || 'Failed to add to cart';
        toast.error(message);
      }
    }
  );

  // Update cart item quantity
  const updateCartItemMutation = useMutation(
    async ({ itemId, quantity }) => {
      const response = await axios.put(`/cart/items/${itemId}`, {
        quantity
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
      },
      onError: (error) => {
        const message = error.response?.data?.detail || 'Failed to update quantity';
        toast.error(message);
      }
    }
  );

  // Remove item from cart
  const removeFromCartMutation = useMutation(
    async (itemId) => {
      await axios.delete(`/cart/items/${itemId}`);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        toast.success('Item removed from cart');
      },
      onError: (error) => {
        const message = error.response?.data?.detail || 'Failed to remove item';
        toast.error(message);
      }
    }
  );

  // Clear cart
  const clearCartMutation = useMutation(
    async () => {
      await axios.delete('/cart/');
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        toast.success('Cart cleared');
      },
      onError: (error) => {
        const message = error.response?.data?.detail || 'Failed to clear cart';
        toast.error(message);
      }
    }
  );

  // Create order
  const createOrderMutation = useMutation(
    async () => {
      const cartResponse = await axios.get('/cart/');
      const cartData = cartResponse.data;
      
      if (!cartData.items || cartData.items.length === 0) {
        throw new Error('Cart is empty');
      }

      const response = await axios.post('/orders/', {
        cart_id: cartData.id
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        queryClient.invalidateQueries('orders');
        toast.success('Order created successfully!');
      },
      onError: (error) => {
        const message = error.response?.data?.detail || error.message || 'Failed to create order';
        toast.error(message);
      }
    }
  );

  const addToCart = (productId, quantity = 1) => {
    addToCartMutation.mutate({ productId, quantity });
  };

  const updateCartItem = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    updateCartItemMutation.mutate({ itemId, quantity });
  };

  const removeFromCart = (itemId) => {
    removeFromCartMutation.mutate(itemId);
  };

  const clearCart = () => {
    clearCartMutation.mutate();
  };

  const createOrder = () => {
    createOrderMutation.mutate();
  };

  const refreshCart = () => {
    queryClient.invalidateQueries('cart');
  };

  // Calculate cart total
  const cartTotal = cart?.items?.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0) || 0;

  // Calculate cart item count
  const cartItemCount = cart?.items?.reduce((count, item) => {
    return count + item.quantity;
  }, 0) || 0;

  const value = {
    cart,
    isLoading,
    error,
    cartTotal,
    cartItemCount,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    createOrder,
    refreshCart,
    isAddingToCart: addToCartMutation.isLoading,
    isUpdatingCart: updateCartItemMutation.isLoading,
    isRemovingFromCart: removeFromCartMutation.isLoading,
    isClearingCart: clearCartMutation.isLoading,
    isCreatingOrder: createOrderMutation.isLoading
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
