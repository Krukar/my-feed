import { config } from '../config';

import login from '../utils/login';

const unpublish = async () => {
    try {
        /* ====================

            Login

        ====================  */
        const { did, accessJwt } = await login();

        /* ====================

            Unpublish

        ====================  */
        const res = await fetch(
            'https://bsky.social/xrpc/com.atproto.repo.deleteRecord',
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
                }),
            },
        );

        if (!res.ok) throw new Error(`Delete failed: ${res.status}`);

        console.log('Deleted feed:', config.feed_short_name);
    } catch (err) {
        console.error(err);

        process.exit(1);
    }
};

unpublish();
