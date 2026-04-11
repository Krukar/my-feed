import { config } from '../config';

const login = async () => {
    const res = await fetch(
        'https://bsky.social/xrpc/com.atproto.server.createSession',
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                identifier: config.bluesky_handle,
                password: config.bluesky_app_password,
            }),
        },
    );

    if (!res.ok) throw new Error(`Login failed: ${res.status}`);

    const json = await res.json();

    return json as any;
};

export default login;
