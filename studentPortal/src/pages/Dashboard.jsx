import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={() => { logout(); navigate('/login'); }}>Logout</button>
      <nav>
        <button onClick={() => navigate('profile')}>Profile</button>
        <button onClick={() => navigate('students')}>Students</button>
      </nav>
      <Outlet />
    </div>
  );
};

export default Dashboard;