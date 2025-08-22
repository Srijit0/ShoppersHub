import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiUser, FiLogOut, FiMenu, FiX, FiShoppingCart } from 'react-icons/fi';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const NavbarContainer = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  z-index: 1000;
  padding: 0;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  text-decoration: none;
  gap: 10px;

  svg {
    font-size: 1.8rem;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 30px;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;

  &:hover {
    color: #667eea;
  }

  &.active {
    color: #667eea;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 1px;
    }
  }
`;

const NavActions = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

const ActionButton = styled(motion.button)`
  background: transparent;
  border: none;
  color: #374151;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background: rgba(102, 126, 234, 0.1);
    color: #667eea;
  }
`;

const CartButton = styled(ActionButton)`
  position: relative;
`;

const CartBadge = styled(motion.span)`
  position: absolute;
  top: -5px;
  right: -5px;
  background: #ef4444;
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
`;

const AuthButton = styled(motion.button)`
  background: ${props => props.variant === 'primary' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'};
  color: ${props => props.variant === 'primary' ? 'white' : '#667eea'};
  border: ${props => props.variant === 'primary' ? 'none' : '2px solid #667eea'};
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.variant === 'primary' ? '0 4px 15px rgba(102, 126, 234, 0.4)' : 'none'};
  }
`;

const MobileMenuButton = styled(ActionButton)`
  display: none;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding: 20px;
  display: none;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileNavLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const MobileNavLink = styled(Link)`
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
  transition: color 0.3s ease;

  &:hover {
    color: #667eea;
  }

  &.active {
    color: #667eea;
  }
`;

const UserMenu = styled(motion.div)`
  position: relative;
`;

const UserDropdown = styled(motion.div)`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 10px 0;
  min-width: 150px;
  border: 1px solid #f1f5f9;
`;

const DropdownItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  color: #374151;
  text-decoration: none;
  transition: background 0.3s ease;

  &:hover {
    background: #f8fafc;
    color: #667eea;
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  color: #ef4444;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #fef2f2;
  }
`;

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { cartItemCount } = useCart();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <NavbarContainer
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <NavContent>
          <Logo to="/">
            <FiShoppingBag />
            ShoppersHub
          </Logo>

          <NavLinks>
            <NavLink to="/" className={isActive('/') ? 'active' : ''}>
              Home
            </NavLink>
            <NavLink to="/products" className={isActive('/products') ? 'active' : ''}>
              Products
            </NavLink>
            {isAuthenticated && (
              <>
                <NavLink to="/cart" className={isActive('/cart') ? 'active' : ''}>
                  Cart
                </NavLink>
                <NavLink to="/orders" className={isActive('/orders') ? 'active' : ''}>
                  Orders
                </NavLink>
              </>
            )}
          </NavLinks>

          <NavActions>
            {isAuthenticated ? (
              <>
                <CartButton
                  as={Link}
                  to="/cart"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiShoppingCart />
                  {cartItemCount > 0 && (
                    <CartBadge
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      key={cartItemCount}
                    >
                      {cartItemCount}
                    </CartBadge>
                  )}
                </CartButton>

                <UserMenu>
                  <ActionButton
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiUser />
                  </ActionButton>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <UserDropdown
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <DropdownItem to="/profile">
                          <FiUser />
                          Profile
                        </DropdownItem>
                        <LogoutButton onClick={handleLogout}>
                          <FiLogOut />
                          Logout
                        </LogoutButton>
                      </UserDropdown>
                    )}
                  </AnimatePresence>
                </UserMenu>
              </>
            ) : (
              <>
                <AuthButton
                  as={Link}
                  to="/login"
                  variant="secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login
                </AuthButton>
                <AuthButton
                  as={Link}
                  to="/register"
                  variant="primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign Up
                </AuthButton>
              </>
            )}

            <MobileMenuButton
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </MobileMenuButton>
          </NavActions>
        </NavContent>
      </NavbarContainer>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MobileNavLinks>
              <MobileNavLink to="/" className={isActive('/') ? 'active' : ''}>
                Home
              </MobileNavLink>
              <MobileNavLink to="/products" className={isActive('/products') ? 'active' : ''}>
                Products
              </MobileNavLink>
              {isAuthenticated ? (
                <>
                  <MobileNavLink to="/cart" className={isActive('/cart') ? 'active' : ''}>
                    Cart ({cartItemCount})
                  </MobileNavLink>
                  <MobileNavLink to="/orders" className={isActive('/orders') ? 'active' : ''}>
                    Orders
                  </MobileNavLink>
                  <MobileNavLink to="/profile" className={isActive('/profile') ? 'active' : ''}>
                    Profile
                  </MobileNavLink>
                  <LogoutButton onClick={handleLogout}>
                    <FiLogOut />
                    Logout
                  </LogoutButton>
                </>
              ) : (
                <>
                  <MobileNavLink to="/login" className={isActive('/login') ? 'active' : ''}>
                    Login
                  </MobileNavLink>
                  <MobileNavLink to="/register" className={isActive('/register') ? 'active' : ''}>
                    Sign Up
                  </MobileNavLink>
                </>
              )}
            </MobileNavLinks>
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
