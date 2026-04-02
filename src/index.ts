import express from 'express';
import cors from 'cors';

import { config } from './config';

const app = express();
app.use(cors());
app.use(express.json());

/* ====================

  What does this do?

====================  */
app.get('/.well-known/did.json', (_req, res) => {
    // const hostname = config.hostname.replace(/^https?:\/\//, '');
    // res.json({
    //     '@context': ['https://www.w3.org/ns/did/v1'],
    //     id: `did:web:${hostname}`,
    //     service: [
    //         {
    //             id: '#bsky_fg',
    //             type: 'BskyFeedGenerator',
    //             serviceEndpoint: config.hostname,
    //         },
    //     ],
    // });
});

/* ====================

  This describes the feed

==================== */
app.get('/xrpc/app.bsky.feed.describeFeedGenerator', (_req, res) => {
    // const hostname = config.hostname.replace(/^https?:\/\//, '');
    // res.json({
    //     did: `did:web:${hostname}`,
    //     feeds: [{ uri: feedUri }],
    // });
});

/* ====================

  Get feed skeleton

==================== */
app.get('/xrpc/app.bsky.feed.getFeedSkeleton', async (req, res) => {
    // try {
    //     const rawLimit = parseInt(
    //         (req.query.limit as string) ?? String(DEFAULT_LIMIT),
    //         10,
    //     );
    //     const limit = Math.min(
    //         isNaN(rawLimit) ? DEFAULT_LIMIT : rawLimit,
    //         MAX_LIMIT,
    //     );
    //     const cursor = (req.query.cursor as string) || undefined;
    //     const result = await getAccountsFeed(limit, cursor);
    //     res.json(result);
    // } catch (err) {
    //     console.error('[getFeedSkeleton] error', err);
    //     res.status(500).json({
    //         error: 'InternalServerError',
    //         message: 'Unexpected error',
    //     });
    // }
});

/* ====================

  Health Check

==================== */
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
    });
    // res.json({
    //     status: 'ok',
    //     feed: feedUri,
    //     accounts: config.followedDids.length,
    // });
});

/* ====================

  Health Check

==================== */
app.listen(config.port, () => {
    console.log('running');
    //     console.log(`
    // ╔══════════════════════════════════════════════════════╗
    // ║        Bluesky Feed Generator running                 ║
    // ╠══════════════════════════════════════════════════════╣
    // ║  Port     : ${String(config.port).padEnd(38)}║
    // ║  Feed     : ${config.feedShortName.padEnd(38)}║
    // ║  Accounts : ${String(config.followedDids.length).padEnd(38)}║
    // ╚══════════════════════════════════════════════════════╝
    //   `);
});
