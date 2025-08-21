import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Welcome to Student Portal</h1>
      <button onClick={() => navigate('/login')}>Login</button>
    </div>
  );
};

export default Landing;