import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiShoppingCart, FiFilter } from 'react-icons/fi';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  Container, 
  Section, 
  SectionTitle, 
  ProductCard, 
  GridContainer, 
  Input, 
  PrimaryButton,
  LoadingContainer,
  LoadingSpinner,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateText
} from '../components/styled/Common';

const ProductsContainer = styled.div`
  padding: 40px 0;
`;

const SearchContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchInput = styled(Input)`
  flex: 1;
  max-width: 400px;
  position: relative;

  @media (max-width: 768px) {
    max-width: none;
  }
`;

const FilterButton = styled.button`
  background: white;
  border: 2px solid #e2e8f0;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #374151;
  transition: all 0.3s ease;

  &:hover {
    border-color: #667eea;
    color: #667eea;
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #9ca3af;
  margin-bottom: 20px;
`;

const ProductInfo = styled.div`
  padding: 20px;
`;

const ProductTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: #1f2937;
`;

const ProductDescription = styled.p`
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 15px;
  line-height: 1.5;
`;

const ProductPrice = styled.div`
  font-size: 1.3rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 15px;
`;

const ProductActions = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
`;

const AddToCartButton = styled(PrimaryButton)`
  flex: 1;
  font-size: 0.9rem;
  padding: 10px 16px;
`;

const ViewDetailsButton = styled(Link)`
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-size: 0.9rem;

  &:hover {
    background: #667eea;
    color: white;
  }
`;

const StockInfo = styled.div`
  font-size: 0.8rem;
  color: ${props => props.inStock ? '#059669' : '#dc2626'};
  margin-bottom: 10px;
  font-weight: 500;
`;

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { isAuthenticated } = useAuth();
  const { addToCart, isAddingToCart } = useCart();

  // Fetch products
  const { data: products, isLoading, error } = useQuery(
    'products',
    async () => {
      const response = await axios.get('/products/');
      return response.data;
    },
    {
      refetchOnWindowFocus: false,
    }
  );

  // Filter products based on search term
  const filteredProducts = products?.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const handleAddToCart = (productId) => {
    if (!isAuthenticated) {
      // You could redirect to login or show a modal
      return;
    }
    addToCart(productId, 1);
  };

  if (isLoading) {
    return (
      <LoadingContainer>
        <LoadingSpinner />
        <p>Loading products...</p>
      </LoadingContainer>
    );
  }

  if (error) {
    return (
      <EmptyState>
        <EmptyStateIcon>⚠️</EmptyStateIcon>
        <EmptyStateTitle>Error Loading Products</EmptyStateTitle>
        <EmptyStateText>Failed to load products. Please try again later.</EmptyStateText>
      </EmptyState>
    );
  }

  return (
    <Section>
      <Container>
        <SectionTitle>Our Products</SectionTitle>
        
        <SearchContainer>
          <SearchInput
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FilterButton>
            <FiFilter />
            Filters
          </FilterButton>
        </SearchContainer>

        {filteredProducts.length === 0 ? (
          <EmptyState>
            <EmptyStateIcon>🔍</EmptyStateIcon>
            <EmptyStateTitle>No Products Found</EmptyStateTitle>
            <EmptyStateText>
              {searchTerm ? `No products match "${searchTerm}"` : 'No products available'}
            </EmptyStateText>
          </EmptyState>
        ) : (
          <GridContainer>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard>
                  <ProductImage>
                    <FiShoppingCart />
                  </ProductImage>
                  <ProductInfo>
                    <ProductTitle>{product.name}</ProductTitle>
                    <ProductDescription>
                      {product.description.length > 100
                        ? `${product.description.substring(0, 100)}...`
                        : product.description}
                    </ProductDescription>
                    <StockInfo inStock={product.stock > 0}>
                      {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </StockInfo>
                    <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
                    <ProductActions>
                      <AddToCartButton
                        onClick={() => handleAddToCart(product.id)}
                        disabled={!isAuthenticated || product.stock === 0 || isAddingToCart}
                        size="small"
                      >
                        {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                      </AddToCartButton>
                      <ViewDetailsButton to={`/products/${product.id}`}>
                        View
                      </ViewDetailsButton>
                    </ProductActions>
                  </ProductInfo>
                </ProductCard>
              </motion.div>
            ))}
          </GridContainer>
        )}
      </Container>
    </Section>
  );
};

export default Products;
