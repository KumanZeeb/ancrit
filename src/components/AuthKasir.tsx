import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface AuthKasirProps {
  children: React.ReactNode;
}

export default function AuthKasir({ children }: AuthKasirProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const authStatus = localStorage.getItem('kasir_auth') === 'true';
    if (!authStatus) {
      navigate('/kasir-login');
    }
  }, [navigate]);

  return <>{children}</>;
}