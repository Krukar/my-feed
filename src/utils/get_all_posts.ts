const get_all_posts = async (did: string, jwt: string) => {
    const posts: any[] = [];

    let cursor: string | undefined;

    do {
        const url = new URL(
            'https://bsky.social/xrpc/app.bsky.feed.getAuthorFeed',
        );

        url.searchParams.set('actor', did);
        url.searchParams.set('limit', '100');

        if (cursor) url.searchParams.set('cursor', cursor);

        const res = await fetch(url.toString(), {
            headers: { Authorization: `Bearer ${jwt}` },
        });

        if (!res.ok) throw new Error(`Feed fetch failed: ${res.status}`);

        const json: any = await res.json();

        for (const item of json.feed) {
            // Skip replies
            if (item.reply) continue;

            // Skip quotes
            if (item.reason) continue;

            // Skip posts with media
            if (item.post.embed) continue;

            posts.push(item.post);
        }

        cursor = json.cursor;
    } while (cursor);

    return posts;
};

export default get_all_posts;
