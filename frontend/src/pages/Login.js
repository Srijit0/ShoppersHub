import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { 
  Container, 
  Section, 
  Form, 
  FormGroup, 
  Label, 
  Input, 
  PrimaryButton,
  SecondaryButton
} from '../components/styled/Common';

const LoginContainer = styled.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 40px 0;
`;

const LoginCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
`;

const LoginTitle = styled.h1`
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 30px;
`;

const LoginSubtitle = styled.p`
  text-align: center;
  color: #6b7280;
  margin-bottom: 30px;
`;

const InputContainer = styled.div`
  position: relative;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  z-index: 1;
`;

const StyledInput = styled(Input)`
  padding-left: 48px;
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #9ca3af;
  cursor: pointer;
  z-index: 1;

  &:hover {
    color: #667eea;
  }
`;

const ForgotPassword = styled(Link)`
  display: block;
  text-align: right;
  color: #667eea;
  text-decoration: none;
  font-size: 0.9rem;
  margin-top: 10px;

  &:hover {
    text-decoration: underline;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 30px 0;
  color: #9ca3af;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #e5e7eb;
  }

  span {
    padding: 0 15px;
    font-size: 0.9rem;
  }
`;

const RegisterLink = styled.div`
  text-align: center;
  margin-top: 20px;
  color: #6b7280;

  a {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(formData.username, formData.password);
      if (success) {
        navigate(from, { replace: true });
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section>
      <Container>
        <LoginContainer>
          <LoginCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoginTitle>Welcome Back</LoginTitle>
            <LoginSubtitle>Sign in to your account to continue shopping</LoginSubtitle>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="username">Username</Label>
                <InputContainer>
                  <InputIcon>
                    <FiMail />
                  </InputIcon>
                  <StyledInput
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                  />
                </InputContainer>
              </FormGroup>

              <FormGroup>
                <Label htmlFor="password">Password</Label>
                <InputContainer>
                  <InputIcon>
                    <FiLock />
                  </InputIcon>
                  <StyledInput
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                  />
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </PasswordToggle>
                </InputContainer>
                <ForgotPassword to="/forgot-password">
                  Forgot your password?
                </ForgotPassword>
              </FormGroup>

              <PrimaryButton
                type="submit"
                disabled={isLoading}
                size="large"
                style={{ width: '100%', marginTop: '20px' }}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </PrimaryButton>
            </Form>

            <Divider>
              <span>or</span>
            </Divider>

            <SecondaryButton
              as={Link}
              to="/register"
              size="large"
              style={{ width: '100%' }}
            >
              Create New Account
            </SecondaryButton>

            <RegisterLink>
              Don't have an account?{' '}
              <Link to="/register">Sign up here</Link>
            </RegisterLink>
          </LoginCard>
        </LoginContainer>
      </Container>
    </Section>
  );
};

export default Login;
