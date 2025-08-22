import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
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

const RegisterContainer = styled.div`
  max-width: 400px;
  margin: 0 auto;
  padding: 40px 0;
`;

const RegisterCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
`;

const RegisterTitle = styled.h1`
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 30px;
`;

const RegisterSubtitle = styled.p`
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

const LoginLink = styled.div`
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

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const success = await register(formData.username, formData.email, formData.password);
      if (success) {
        navigate('/login');
      }
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section>
      <Container>
        <RegisterContainer>
          <RegisterCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <RegisterTitle>Create Account</RegisterTitle>
            <RegisterSubtitle>Join ShoppersHub and start shopping today</RegisterSubtitle>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="username">Username</Label>
                <InputContainer>
                  <InputIcon>
                    <FiUser />
                  </InputIcon>
                  <StyledInput
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    required
                  />
                </InputContainer>
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <InputContainer>
                  <InputIcon>
                    <FiMail />
                  </InputIcon>
                  <StyledInput
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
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
                    placeholder="Create a password"
                    required
                  />
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </PasswordToggle>
                </InputContainer>
              </FormGroup>

              <FormGroup>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <InputContainer>
                  <InputIcon>
                    <FiLock />
                  </InputIcon>
                  <StyledInput
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                  />
                  <PasswordToggle
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </PasswordToggle>
                </InputContainer>
              </FormGroup>

              <PrimaryButton
                type="submit"
                disabled={isLoading}
                size="large"
                style={{ width: '100%', marginTop: '20px' }}
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </PrimaryButton>
            </Form>

            <Divider>
              <span>or</span>
            </Divider>

            <SecondaryButton
              as={Link}
              to="/login"
              size="large"
              style={{ width: '100%' }}
            >
              Sign In to Existing Account
            </SecondaryButton>

            <LoginLink>
              Already have an account?{' '}
              <Link to="/login">Sign in here</Link>
            </LoginLink>
          </RegisterCard>
        </RegisterContainer>
      </Container>
    </Section>
  );
};

export default Register;
