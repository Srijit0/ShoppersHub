import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiTrash2, FiMinus, FiPlus, FiArrowRight } from 'react-icons/fi';
import styled from 'styled-components';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Container, 
  Section, 
  SectionTitle, 
  PrimaryButton,
  SecondaryButton,
  LoadingContainer,
  LoadingSpinner,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateText
} from '../components/styled/Common';

const CartContainer = styled.div`
  padding: 40px 0;
`;

const CartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const CartItem = styled(motion.div)`
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 20px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const ItemImage = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #9ca3af;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ItemTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;

const ItemPrice = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: #667eea;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
`;

const QuantityButton = styled.button`
  background: #f8fafc;
  border: none;
  padding: 8px 12px;
  cursor: pointer;
  color: #374151;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    background: #e2e8f0;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const QuantityInput = styled.input`
  border: none;
  padding: 8px 12px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  width: 50px;
  background: white;

  &:focus {
    outline: none;
  }
`;

const RemoveButton = styled.button`
  background: #fee2e2;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  color: #dc2626;
  transition: all 0.3s ease;

  &:hover {
    background: #fecaca;
  }
`;

const CartSummary = styled.div`
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
  height: fit-content;
  position: sticky;
  top: 100px;
`;

const SummaryTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 20px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f1f5f9;

  &:last-child {
    border-bottom: none;
    font-weight: 700;
    font-size: 1.2rem;
    color: #667eea;
  }
`;

const SummaryLabel = styled.span`
  color: #6b7280;
`;

const SummaryValue = styled.span`
  font-weight: 600;
  color: #1f2937;
`;

const CheckoutButton = styled(PrimaryButton)`
  width: 100%;
  margin-top: 20px;
  font-size: 1.1rem;
  padding: 15px;
`;

const ContinueShoppingButton = styled(SecondaryButton)`
  width: 100%;
  margin-top: 10px;
  font-size: 1rem;
  padding: 12px;
`;

const Cart = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const {
    cart,
    isLoading,
    cartTotal,
    cartItemCount,
    updateCartItem,
    removeFromCart,
    clearCart,
    createOrder,
    isCreatingOrder
  } = useCart();

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity >= 1) {
      updateCartItem(itemId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    try {
      await createOrder();
      navigate('/orders');
    } catch (error) {
      console.error('Checkout failed:', error);
    }
  };

  if (isLoading) {
    return (
      <LoadingContainer>
        <LoadingSpinner />
        <p>Loading cart...</p>
      </LoadingContainer>
    );
  }

  if (!cart?.items || cart.items.length === 0) {
    return (
      <Section>
        <Container>
          <EmptyState>
            <EmptyStateIcon>🛒</EmptyStateIcon>
            <EmptyStateTitle>Your Cart is Empty</EmptyStateTitle>
            <EmptyStateText>Add some products to your cart to get started!</EmptyStateText>
            <PrimaryButton as={Link} to="/products" size="large" style={{ marginTop: '20px' }}>
              Continue Shopping
              <FiArrowRight />
            </PrimaryButton>
          </EmptyState>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <CartContainer>
          <SectionTitle>Shopping Cart ({cartItemCount} items)</SectionTitle>

          <CartGrid>
            <CartItems>
              {cart.items.map((item, index) => (
                <CartItem
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ItemImage>
                    <FiShoppingCart />
                  </ItemImage>
                  
                  <ItemInfo>
                    <ItemTitle>{item.product.name}</ItemTitle>
                    <ItemPrice>${item.product.price.toFixed(2)}</ItemPrice>
                  </ItemInfo>

                  <QuantityControls>
                    <QuantityButton
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <FiMinus />
                    </QuantityButton>
                    <QuantityInput
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                      min="1"
                      max={item.product.stock}
                    />
                    <QuantityButton
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                    >
                      <FiPlus />
                    </QuantityButton>
                  </QuantityControls>

                  <RemoveButton onClick={() => removeFromCart(item.id)}>
                    <FiTrash2 />
                  </RemoveButton>
                </CartItem>
              ))}
            </CartItems>

            <CartSummary>
              <SummaryTitle>Order Summary</SummaryTitle>
              
              <SummaryRow>
                <SummaryLabel>Subtotal ({cartItemCount} items)</SummaryLabel>
                <SummaryValue>${cartTotal.toFixed(2)}</SummaryValue>
              </SummaryRow>
              
              <SummaryRow>
                <SummaryLabel>Shipping</SummaryLabel>
                <SummaryValue>Free</SummaryValue>
              </SummaryRow>
              
              <SummaryRow>
                <SummaryLabel>Total</SummaryLabel>
                <SummaryValue>${cartTotal.toFixed(2)}</SummaryValue>
              </SummaryRow>

              <CheckoutButton
                onClick={handleCheckout}
                disabled={isCreatingOrder}
                size="large"
              >
                {isCreatingOrder ? 'Processing...' : 'Proceed to Checkout'}
              </CheckoutButton>

              <ContinueShoppingButton as={Link} to="/products">
                Continue Shopping
              </ContinueShoppingButton>
            </CartSummary>
          </CartGrid>
        </CartContainer>
      </Container>
    </Section>
  );
};

export default Cart;
