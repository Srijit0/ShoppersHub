import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiArrowLeft, FiMinus, FiPlus } from 'react-icons/fi';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  Container, 
  Section, 
  PrimaryButton,
  LoadingContainer,
  LoadingSpinner,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateText
} from '../components/styled/Common';

const ProductDetailContainer = styled.div`
  padding: 40px 0;
`;

const BackButton = styled.button`
  background: transparent;
  border: none;
  color: #667eea;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 30px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(-5px);
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 400px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8rem;
  color: #9ca3af;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    height: 300px;
    font-size: 6rem;
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ProductTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ProductPrice = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #667eea;
`;

const ProductDescription = styled.p`
  color: #6b7280;
  font-size: 1.1rem;
  line-height: 1.7;
  margin: 0;
`;

const StockInfo = styled.div`
  font-size: 1rem;
  color: ${props => props.inStock ? '#059669' : '#dc2626'};
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const QuantityContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 20px 0;
`;

const QuantityLabel = styled.label`
  font-weight: 600;
  color: #374151;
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
  padding: 12px 16px;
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
  padding: 12px 16px;
  text-align: center;
  font-size: 1rem;
  font-weight: 600;
  width: 60px;
  background: white;

  &:focus {
    outline: none;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const AddToCartButton = styled(PrimaryButton)`
  flex: 1;
  font-size: 1.1rem;
  padding: 15px 30px;
`;

const SecondaryButton = styled.button`
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 15px 30px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.1rem;

  &:hover {
    background: #667eea;
    color: white;
  }
`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useAuth();
  const { addToCart, isAddingToCart } = useCart();

  // Fetch product details
  const { data: product, isLoading, error } = useQuery(
    ['product', id],
    async () => {
      const response = await axios.get(`/products/${id}`);
      return response.data;
    },
    {
      refetchOnWindowFocus: false,
    }
  );

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product?.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addToCart(product.id, quantity);
  };

  if (isLoading) {
    return (
      <LoadingContainer>
        <LoadingSpinner />
        <p>Loading product details...</p>
      </LoadingContainer>
    );
  }

  if (error || !product) {
    return (
      <EmptyState>
        <EmptyStateIcon>⚠️</EmptyStateIcon>
        <EmptyStateTitle>Product Not Found</EmptyStateTitle>
        <EmptyStateText>The product you're looking for doesn't exist.</EmptyStateText>
      </EmptyState>
    );
  }

  return (
    <Section>
      <Container>
        <ProductDetailContainer>
          <BackButton onClick={() => navigate(-1)}>
            <FiArrowLeft />
            Back to Products
          </BackButton>

          <ProductGrid>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ProductImage>
                <FiShoppingCart />
              </ProductImage>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ProductInfo>
                <ProductTitle>{product.name}</ProductTitle>
                <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
                <ProductDescription>{product.description}</ProductDescription>
                
                <StockInfo inStock={product.stock > 0}>
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </StockInfo>

                {product.stock > 0 && (
                  <>
                    <QuantityContainer>
                      <QuantityLabel>Quantity:</QuantityLabel>
                      <QuantityControls>
                        <QuantityButton
                          onClick={() => handleQuantityChange(quantity - 1)}
                          disabled={quantity <= 1}
                        >
                          <FiMinus />
                        </QuantityButton>
                        <QuantityInput
                          type="number"
                          value={quantity}
                          onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                          min="1"
                          max={product.stock}
                        />
                        <QuantityButton
                          onClick={() => handleQuantityChange(quantity + 1)}
                          disabled={quantity >= product.stock}
                        >
                          <FiPlus />
                        </QuantityButton>
                      </QuantityControls>
                    </QuantityContainer>

                    <ActionButtons>
                      <AddToCartButton
                        onClick={handleAddToCart}
                        disabled={isAddingToCart}
                        size="large"
                      >
                        {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                      </AddToCartButton>
                      <SecondaryButton onClick={() => navigate('/cart')}>
                        View Cart
                      </SecondaryButton>
                    </ActionButtons>
                  </>
                )}
              </ProductInfo>
            </motion.div>
          </ProductGrid>
        </ProductDetailContainer>
      </Container>
    </Section>
  );
};

export default ProductDetail;
