import { config } from './config';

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

const publish = async () => {
    try {
        /* ====================

            Login

        ====================  */
        const { did, accessJwt } = await login();

        /* ====================

            Publish

        ====================  */
        const res = await fetch(
            'https://bsky.social/xrpc/com.atproto.repo.putRecord',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessJwt}`,
                },
                body: JSON.stringify({
                    repo: did,
                    collection: 'app.bsky.feed.generator',
                    rkey: config.feed_short_name,
                    record: {
                        $type: 'app.bsky.feed.generator',
                        did: `did:web:${config.feed_hostname}`,
                        displayName: config.feed_display_name,
                        description: config.feed_description,
                        // createdAt: new Date().toISOString(),
                    },
                }),
            },
        );

        if (!res.ok) throw new Error(`Publish failed: ${res.status}`);

        const json = await res.json();

        console.log('Published', json);
    } catch (err) {
        console.log(err);

        process.exit(1);
    }
};

publish();
