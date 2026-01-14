export const login = async (data: any) => {
    const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify(data) });
    if (!res.ok) {
        throw new Error("Login failed");
    }

    return res.json();
}