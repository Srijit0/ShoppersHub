import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { 
  Container, 
  Section, 
  SectionTitle, 
  Form, 
  FormGroup, 
  Label, 
  Input, 
  PrimaryButton,
  SecondaryButton
} from '../components/styled/Common';

const ProfileContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 0;
`;

const ProfileCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #f1f5f9;
`;

const ProfileHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const ProfileAvatar = styled.div`
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2.5rem;
  color: white;
  font-weight: 700;
`;

const ProfileName = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 10px;
`;

const ProfileEmail = styled.p`
  color: #6b7280;
  font-size: 1.1rem;
`;

const ProfileStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin: 30px 0;
  padding: 20px;
  background: #f8fafc;
  border-radius: 12px;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
`;

const EditButton = styled.button`
  background: transparent;
  border: 2px solid #667eea;
  color: #667eea;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: #667eea;
    color: white;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
  justify-content: center;
`;

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const success = await updateProfile(formData);
      if (success) {
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Profile update failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      email: user?.email || ''
    });
    setIsEditing(false);
  };

  if (!user) {
    return (
      <Section>
        <Container>
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h2>Please log in to view your profile</h2>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <ProfileContainer>
          <ProfileCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProfileHeader>
              <ProfileAvatar>
                {user.username?.charAt(0).toUpperCase()}
              </ProfileAvatar>
              <ProfileName>{user.username}</ProfileName>
              <ProfileEmail>{user.email}</ProfileEmail>
            </ProfileHeader>

            <ProfileStats>
              <StatItem>
                <StatNumber>0</StatNumber>
                <StatLabel>Orders</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>0</StatNumber>
                <StatLabel>Wishlist</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>0</StatNumber>
                <StatLabel>Reviews</StatLabel>
              </StatItem>
            </ProfileStats>

            {isEditing ? (
              <Form>
                <FormGroup>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />
                </FormGroup>

                <ActionButtons>
                  <PrimaryButton
                    onClick={handleSave}
                    disabled={isLoading}
                    size="large"
                  >
                    {isLoading ? 'Saving...' : 'Save Changes'}
                  </PrimaryButton>
                  <SecondaryButton
                    onClick={handleCancel}
                    size="large"
                  >
                    Cancel
                  </SecondaryButton>
                </ActionButtons>
              </Form>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <EditButton onClick={() => setIsEditing(true)}>
                  <FiEdit2 />
                  Edit Profile
                </EditButton>
              </div>
            )}
          </ProfileCard>
        </ProfileContainer>
      </Container>
    </Section>
  );
};

export default Profile;
