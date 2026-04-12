import { writeFile } from 'fs/promises';

import get_all_posts from '../utils/get_all_posts';
import login from '../utils/login';

const sort_posts = (posts: any[]) =>
    posts.sort((a, b) => b.likeCount - a.likeCount);

const feed = async () => {
    try {
        /* ====================

            Login

        ====================  */
        const { did, accessJwt } = await login();

        /* ====================

            Feed logic

        ====================  */
        // Get text only posts
        const posts = await get_all_posts(did, accessJwt);

        // Sort them by likes
        const sorted = sort_posts(posts);

        // Get the Top 10
        const top_ten = sorted.slice(0, 10);

        // Map the uris
        const feed = top_ten.map(({ uri }) => ({
            post: uri,
        }));

        const json = {
            feed,
        };

        await writeFile('data/feed.json', JSON.stringify(json, null, 2));

        console.log('Generated feed successfully', json);
    } catch (err) {
        console.error(err);

        process.exit(1);
    }
};

feed();
