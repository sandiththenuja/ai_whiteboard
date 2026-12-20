import { createRemoteJWKSet, jwtVerify } from "jose";

const base = process.env.NEON_AUTH_URL ? process.env.NEON_AUTH_URL.replace(/\/$/, "") : null

const jwksUrl = base ? `${base}/.well-known/jwks.json` : null

if (!base){
    console.warn("NEON_AUTH_URL is not set - protect routes will reject every request");
}

const jwks = base ? createRemoteJWKSet(new URL(jwksUrl)) : null

if (base) console.log(`Neon auth enabled - JWKS: ${jwksUrl}`);

export const verify = async (token) => {
    if (!base || !jwks) {
        throw new Error("Neon auth is not configured");
    }

    if (typeof token === "string" && token.split(".").length === 3) {
        const { payload } = await jwtVerify(token, jwks);
        return { email: payload.email, name: payload.name, sub: payload.sub || payload.id };
    }

    const res = await fetch(`${base}/get-session`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) throw new Error(`neon get-session ${res.status}`);

    const data = await res.json();
    const user = data?.user;
    if (!user?.email) throw new Error("neon session has no user");

    return { email: user.email, name: user.name, sub: user.id };
};
