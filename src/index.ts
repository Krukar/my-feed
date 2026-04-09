import express from 'express';
import cors from 'cors';

import { config } from './config';

const app = express();
app.use(cors());
app.use(express.json());

const feed_short_name = 'billy-zane-420';
const feed_uri = `at://${config.did}/app.bsky.feed.generator/${feed_short_name}`;

/* ====================

  Identity

  Proves you own the server via DID (Decentralized Identifier)
  Uses did:web:<your-hostname> format
  Tells Bluesky where your feed generator lives

====================  */
app.get('/.well-known/did.json', (_req, res) => {
    const hostname = config.feed_hostname.replace(/^https?:\/\//, '');

    res.json({
        '@context': ['https://www.w3.org/ns/did/v1'],
        id: `did:web:${hostname}`,
        service: [
            {
                id: '#bsky_fg',
                type: 'BskyFeedGenerator',
                serviceEndpoint: config.feed_hostname,
            },
        ],
    });
});

/* ====================

  Lists which feeds your server provides (each has an at:// URI)
  A server can host multiple feeds

==================== */
app.get('/xrpc/app.bsky.feed.describeFeedGenerator', (_req, res) => {
    const hostname = config.feed_hostname.replace(/^https?:\/\//, '');

    res.json({
        did: `did:web:${hostname}`,
        feeds: [{ uri: feed_uri }],
    });
});

/* ====================

  This is the core — it's called whenever a user loads your feed
  Receives limit and cursor (for pagination)
  Returns just a list of post uris (e.g. at://did:plc:.../app.bsky.feed.post/abc123)
  Bluesky then fetches the full post data for those URIs
  Your code can filter/rank/curate posts however you want

==================== */
app.get('/xrpc/app.bsky.feed.getFeedSkeleton', async (req, res) => {
    try {
        const result = {
            feed: [
                {
                    post: `at://${config.did}/app.bsky.feed.post/3mie7kfhxtc2z`,
                },
            ],
        };

        res.json(result);
    } catch (err) {
        console.error('[getFeedSkeleton] error', err);

        res.status(500).json({
            error: 'InternalServerError',
            message: 'Unexpected error',
        });
    }
});

/* ====================

  Health Check

==================== */
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        feed: feed_uri,
    });
});

/* ====================

  Running the feed

==================== */
app.listen(config.port, () => {
    console.log(`
    ╔══════════════════════════════════════════════════════╗
    ║        Bluesky Feed Generator running                 ║
    ╠══════════════════════════════════════════════════════╣
    ║  Port     : ${String(config.port).padEnd(38)}║
    ║  Feed     : ${feed_short_name.padEnd(38)}║
    ╚══════════════════════════════════════════════════════╝
      `);
});
