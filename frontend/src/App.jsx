import {useState} from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function App(){
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  const handleChange = (e) =>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = async (e) =>{
    e.preventDefault();
    setMessage('');
    setUser(null);

    try{
      const response = await axios.post(`${API_URL}/api/login`,form);
      setMessage(response.data.message);
      setUser(response.data.user)
    } catch(err){
      setUser(null)
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  }
  return(
    <>
      <h1>React Login</h1>
      <form onSubmit={handleLogin}>
        <input type="email" name="email" placeholder="Enter Email" value={form.email} onChange={handleChange}/>
        <input type="password" name="password" placeholder="Enter Password" value={form.password} onChange={handleChange}/>
        <button type="submit">Login</button>
      </form>
      <h3>{message}</h3>
      {user && (
        <div>
          <h2>Welcome {user.name}</h2>
          <p>User ID: {user.id}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </>
  )
}

export default App