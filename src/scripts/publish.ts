import { config } from '../config';

import login from '../utils/login';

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
                        createdAt: new Date().toISOString(),
                    },
                }),
            },
        );

        if (!res.ok) throw new Error(`Publish failed: ${res.status}`);

        const json = await res.json();

        console.log('Published', json);
    } catch (err) {
        console.error(err);

        process.exit(1);
    }
};

publish();
