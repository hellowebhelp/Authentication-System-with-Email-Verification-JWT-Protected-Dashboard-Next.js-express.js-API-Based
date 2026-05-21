import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL; // ✅ backend api url

export default function VerifyEmail() {
    const params = useSearchParams();
    const router = useRouter();
    const [status, setStatus] = useState('Verifying...');

    useEffect(() => {
        const token = params.get('token');
        if (!token) {
            setStatus('No token provided.');
            return;
        }

        fetch(`${API_URL}/verify?token=${token}`)
            .then(r => r.json())
            .then(data => {
                setStatus(data.message);
                if (data.message.includes('verified')) {
                    setTimeout(() => router.push('/dashboard'), 2000);
                }
            })
            .catch(() => setStatus('Something went wrong.'));
    }, [params]); // ✅ added params as dependency

    return <div style={{ padding: 40 }}><p>{status}</p></div>;
}