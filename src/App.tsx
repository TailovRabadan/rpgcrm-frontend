import { useState, type SubmitEvent } from 'react';
import { api } from './api/axios';
import axios from "axios";
import './App.css';
import {type Hero} from './types/hero'
import { GuildBook} from "./components/GuildBook.tsx";

export function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [hero, setHero] = useState<Hero | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post('/auth/login', {username, password});
      localStorage.setItem('rpgcrm_token', response.data.token);
      setHero(response.data.hero);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response?.status === 401){
        setError('Authorization error. Please try again')
      }
      else{
        const message = axios.isAxiosError(err) ?
            err.response?.data?.message || err.message : 'Authorization error. Check login and password.';
            setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('rpgcrm_token');
    setHero(null);
    setUsername('');
    setPassword('');
  };

  if (hero) {
    return <GuildBook hero={hero} onLogout={handleLogout}/>
  }

  return (
      <div style={{display: 'flex', justifyContent:'center', alignItems:'center', minHeight: '100vh'}}>
        <div className="auth-wrapper">
          <div className="figma-card">
            <h1 className="figma-title">Welcome!</h1>

            <form onSubmit={handleLogin} className="auth-form">
              <input
                type="text"
                className="figma-input"
                placeholder="Username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type = "password"
                className="figma-input"
                placeholder="Password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>

                <button type="submit" disabled={loading} className="figma-btn-begin">
                  {loading ? '...' : 'Begin!'}
                </button>

                {error && <div className="figma-error">{error}</div>}
              </div>
            </form>
          </div>
        </div>
      </div>
  );
}

export default App;
