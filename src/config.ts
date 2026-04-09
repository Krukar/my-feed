import dotenv from 'dotenv';

dotenv.config();

export const config = {
    // Whichever port you want to run this on
    port: parseInt(process.env.PORT ?? '3000', 10),

    // Set this to the hostname that you intend to run the service at
    feed_hostname: process.env.FEEDHOSTNAME!,

    // DID of account that publishes the feed
    did: process.env.DID,
};
