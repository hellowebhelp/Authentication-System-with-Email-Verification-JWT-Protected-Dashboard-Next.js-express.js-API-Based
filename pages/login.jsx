import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getUser, getToken, loginUser, saveAuth } from '../utils/callApi'

const Login = () => {

    const router = useRouter()
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({ email: '', password: '' })

    // if loged then redirect dashobard.
    const [user, setUser] = useState(null)
    useEffect(() => {
        const token = getToken()
        const user = getUser()

        if (token || user) {
            router.replace('/dashboard')
            return
        }

        setUser(user)
    }, [])

    // END

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        // setForm('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const data = await loginUser(form.email, form.password)
            saveAuth(data.token, data.user)
            router.push('/dashboard')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="auth-container">
                <div className="auth-card">
                    <h1>Welcome back</h1>
                    <p className="subtitle">Sign in to your account</p>

                    {error && <div className="error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="john@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                name="password"
                                type="password"
                                placeholder="Your password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button className="btn" type="submit" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        No account? <Link href="/register">Sign up</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login;