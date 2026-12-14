import { useQuery } from '@tanstack/react-query'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'

async function getHealth(): Promise<{ status: string }> {
    const response = await fetch(`${apiUrl}/health`)

    if (!response.ok) {
        throw new Error(`Health check returned HTTP ${response.status}`)
    }

    return response.json()
}

export default function BackendStatus() {
    const { data, isPending, isError } = useQuery({
        queryKey: ['backend-health'],
        queryFn: getHealth,
        retry: false,
    })

    let status = 'Healthy'

    if (isPending) {
        status = 'Connecting…'
    } else if (isError || data?.status !== 'ok') {
        status = 'Connection failed'
    }

    return <p className="mt-4 text-slate-700">Backend status: {status}</p>
}