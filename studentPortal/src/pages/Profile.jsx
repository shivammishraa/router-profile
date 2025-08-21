import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  return <div>Logged in as: {user?.username}</div>;
};

export default Profile;