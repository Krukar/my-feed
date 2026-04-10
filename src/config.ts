import dotenv from 'dotenv';

dotenv.config();

export const config = {
    port: parseInt(process.env.PORT ?? '3000', 10),

    feed_hostname: process.env.FEEDHOSTNAME!,
    feed_short_name: process.env.FEEDSHORTNAME!,
    feed_display_name: process.env.FEEDDISPLAYNAME!,
    feed_description: process.env.FEEDDESCRIPTION!,

    bluesky_did: process.env.BLUESKYDID!, // DID of account that publishes the feed
    bluesky_handle: process.env.BLUESKYHANDLE!,
    bluesky_app_password: process.env.BLUESKYAPPPASSWORD!,
};
