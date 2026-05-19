import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { registerUser, saveAuth } from '../utils/callApi'


const Register = () => {
    const router = useRouter()
    const [form, setForm] = useState({ name: '', email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const data = await registerUser(form.name, form.email, form.password)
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
                    <h1>Create account</h1>
                    <p className="subtitle">Sign up to get started</p>

                    {error && <div className="error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full name</label>
                            <input
                                name="name"
                                type="text"
                                placeholder="John Doe"
                                value={form.name}
                                onChange={handleChange}
                                
                            />
                        </div>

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
                                placeholder="Min. 8 characters"
                                value={form.password}
                                onChange={handleChange}
                                required
                                minLength={8}
                            />
                        </div>

                        <button className="btn" type="submit" disabled={loading}>
                            {loading ? 'Creating account...' : 'Create account'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        Already have an account? <Link href="/login">Sign in</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register;

