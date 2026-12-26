import { useState, type SubmitEvent } from 'react';
import { api } from './api/axios';
import axios from "axios";

interface Hero {
  id: number;
  username: string;
  email: string;
  characterClassCode?: string;
  currentLevel: number;
  guildId?: number;
  guildName: string;
  department?:
  {
    id: number;
    name: string;
  };
}

export function App() {
  const [username, setUsername] = useState('comrade_rein');
  const [password,setPassword] = useState('veryhardpassword123');
  const [hero, setHero] = useState<Hero | null> (null);
  const [error, setError] = useState<string | null> (null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: SubmitEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await api.post('/auth/login', {username, password});
      localStorage.setItem('rpgcrm_token', response.data.token);
      setHero(response.data.hero);
    } catch (err: unknown) {
      const message = axios.isAxiosError(err)?
          err.response?.data?.message || err.message: 'Authorization error. Check login and password.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('rpgcrm_token');
    setHero(null);
  };

  return(
      <div style ={{maxWidth: '480px', margin: '60px auto', fontFamily: 'sans-serif', padding: '20px'}}>
        <h1> RPG-CRM (v0.1)</h1>

        {!hero? (
            <form onSubmit={handleLogin} style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
              <h3> Enter the guild </h3>
              <input
                type = "text"
                placeholder="Username"
                value = {username}
                onChange={(e) => setUsername(e.target.value)}
                style = {{padding: '10px', fontSize: '16px'}}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange = {(e) => setPassword(e.target.value)}
                style = {{padding: '10px', fontSize: '16px'}}
              />
              <button
                type = "submit"
                disabled={loading}
                style={{padding: '12px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold'}}
                >
                {loading ? 'Entering..' : 'Enter the game'}
              </button>
              {error && <p style ={{color: 'red'}}> {error} </p>}
            </form>
        ) : (
            <div style = {{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px'}}>
              <h2> {hero.username}</h2>
              <p><strong>Class: </strong> {hero.characterClassCode || '_'}</p>
              <p><strong>Level: </strong> {hero.currentLevel}</p>
              <p><strong>Guild: </strong> {hero.guildName || hero.guildId || '_'}</p>
              <p style={{color: 'green', fontSize: '14px'}}> JWT token saved in localStorage</p>
              <button onClick = {handleLogout} style = {{padding: '8px 16px', cursor: 'pointer'}}>
                Exit
              </button>
            </div>
        )}
      </div>
  );
}

export default App;