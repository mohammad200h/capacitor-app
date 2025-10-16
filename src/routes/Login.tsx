import { useState } from 'react';
import {useNavigate} from 'react-router-dom';

function Login() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const OnSubmit = (event:any) => {
        event.preventDefault();
        setLoading(true);
        console.log('Form submitted');


        setTimeout(() => {
            setLoading(false);
            navigate('/app/dashboard');
        }, 1500);
    }

    return (
       <main style={{textAlign:'center'}}>
        <h2>Login</h2>
        <form onSubmit={OnSubmit}>
            <div>
                <label htmlFor="username">Username</label>
                <input type="text" id="username" name="username" />
            </div>
            <div>
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" />
            </div>
            {loading ? <p>Loading...</p> : <button type="submit">Login</button>}
        </form>
       </main>
    )
};

export default Login;