import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Login() {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate()


const handleLogin = (e) => {
e.preventDefault()
if (email && password) {
localStorage.setItem('user', email)
navigate('/menu')
}
}
return (
<div style={{
minHeight: '90vh',
backgroundImage: 'url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5)',
backgroundSize: 'cover',
display: 'flex',
justifyContent: 'center',
alignItems: 'center'
}}>
<form onSubmit={handleLogin} style={{ background: '#fff', padding: 30, borderRadius: 8 }}>
<h2>Login</h2>
<input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><br /><br />
<input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required /><br /><br />
<button type="submit">Login</button>
</form>
</div>
)
}
