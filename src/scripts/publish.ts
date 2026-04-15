import { config } from '../config';

import login from '../utils/login';

import get_image_blob from '../utils/get_image_blob';

const publish = async () => {
    try {
        /* ====================
        
        Login
        
        ====================  */
        const { did, accessJwt } = await login();

        const blob = await get_image_blob(accessJwt);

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
                        avatar: blob,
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
