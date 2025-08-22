import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiCalendar, FiDollarSign } from 'react-icons/fi';
import styled from 'styled-components';
import { useQuery } from 'react-query';
import axios from 'axios';
import { 
  Container, 
  Section, 
  SectionTitle, 
  LoadingContainer,
  LoadingSpinner,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateText,
  StatusBadge
} from '../components/styled/Common';

const OrdersContainer = styled.div`
  padding: 40px 0;
`;

const OrdersGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const OrderCard = styled(motion.div)`
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f1f5f9;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const OrderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const OrderNumber = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;

const OrderDate = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const OrderTotal = styled.div`
  font-size: 1.3rem;
  font-weight: 700;
  color: #667eea;
  display: flex;
  align-items: center;
  gap: 5px;
`;

const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const OrderItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f8fafc;
  border-radius: 12px;
`;

const ItemImage = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #9ca3af;
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.div`
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 5px;
`;

const ItemDetails = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
`;

const ItemPrice = styled.div`
  font-weight: 600;
  color: #667eea;
`;

const Orders = () => {
  const { data: orders, isLoading, error } = useQuery(
    'orders',
    async () => {
      const response = await axios.get('/orders/');
      return response.data;
    },
    {
      refetchOnWindowFocus: false,
    }
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <LoadingContainer>
        <LoadingSpinner />
        <p>Loading orders...</p>
      </LoadingContainer>
    );
  }

  if (error) {
    return (
      <EmptyState>
        <EmptyStateIcon>⚠️</EmptyStateIcon>
        <EmptyStateTitle>Error Loading Orders</EmptyStateTitle>
        <EmptyStateText>Failed to load your orders. Please try again later.</EmptyStateText>
      </EmptyState>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <Section>
        <Container>
          <EmptyState>
            <EmptyStateIcon>📦</EmptyStateIcon>
            <EmptyStateTitle>No Orders Yet</EmptyStateTitle>
            <EmptyStateText>You haven't placed any orders yet. Start shopping to see your order history!</EmptyStateText>
            <Link to="/products" style={{ 
              display: 'inline-block', 
              marginTop: '20px',
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600'
            }}>
              Start Shopping
            </Link>
          </EmptyState>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <OrdersContainer>
          <SectionTitle>My Orders</SectionTitle>

          <OrdersGrid>
            {orders.map((order, index) => (
              <OrderCard
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <OrderHeader>
                  <OrderInfo>
                    <OrderNumber>Order #{order.id}</OrderNumber>
                    <OrderDate>
                      <FiCalendar />
                      {formatDate(order.created_at)}
                    </OrderDate>
                  </OrderInfo>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <StatusBadge status={order.status}>
                      {order.status}
                    </StatusBadge>
                    <OrderTotal>
                      <FiDollarSign />
                      {order.total.toFixed(2)}
                    </OrderTotal>
                  </div>
                </OrderHeader>

                <OrderItems>
                  {order.items.map((item) => (
                    <OrderItem key={item.id}>
                      <ItemImage>
                        <FiPackage />
                      </ItemImage>
                      <ItemInfo>
                        <ItemName>{item.product.name}</ItemName>
                        <ItemDetails>
                          Quantity: {item.quantity} × ${item.product.price.toFixed(2)}
                        </ItemDetails>
                      </ItemInfo>
                      <ItemPrice>
                        ${(item.quantity * item.product.price).toFixed(2)}
                      </ItemPrice>
                    </OrderItem>
                  ))}
                </OrderItems>
              </OrderCard>
            ))}
          </OrdersGrid>
        </OrdersContainer>
      </Container>
    </Section>
  );
};

export default Orders;
