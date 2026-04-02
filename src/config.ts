import dotenv from 'dotenv';

dotenv.config();

export const config = {
    port: parseInt(process.env.PORT ?? '3000', 10),
    // hostname: required('FEEDGEN_HOSTNAME'),

    // publisherDid: required('FEEDGEN_PUBLISHER_DID'),
    // bskyHandle: required('BSKY_HANDLE'),
    // bskyAppPassword: required('BSKY_APP_PASSWORD'),

    // feedShortName: required('FEEDGEN_FEED_SHORT_NAME'),
    // feedDisplayName: required('FEEDGEN_FEED_DISPLAY_NAME'),
    // feedDescription: required('FEEDGEN_FEED_DESCRIPTION'),

    // followedDids: (process.env.FOLLOWED_DIDS ?? '')
    //     .split(',')
    //     .map((d) => d.trim())
    //     .filter(Boolean),
};

// export const feedUri = `at://${config.publisherDid}/app.bsky.feed.generator/${config.feedShortName}`;
