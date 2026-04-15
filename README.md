# MyFeed

- Generate and serve a static Bluesky Feed with custom feed logic

## How To Start Your Bluesky Top 10 Feed

1. `npm i` to install everything
2. Create `.env`
3. Run `npm run feed` to generate your feed
4. Run `npm run start` to start the server
5. ???
6. Success

### Env Vars

- PORT - 3000
- FEEDHOSTNAME - the domain/subdomain that will be running this app
- FEEDSHORTNAME - The feed Short name ie: the-toronto-mans
- FEEDDISPLAYNAME - The feed display name ie: The Toronto Mans
- FEEDDESCRIPTION - 'The feed description, ie: Hot takes about Toronto
- BLUESKYDID - Bluesky DID
- BLUESKYHANDLE - Bluesky Handle
- BLUESKYAPPPASSWORD - Bluesky App Password

### Scripts

- feed.ts - Generate a JSON file with your post IDs
- publish.ts - Publish or update your Bluesky feed
- unpublish.ts - unpublish your Bluesky feed

### Feed Logic

Currently the feed displays the top 10 text only posts

### Versions

#### 0.1.4

- Added avatar to publish

#### 0.1.3

- Removed replies from feed

#### 0.1.2

- Updated feed generator logic

#### 0.1.1

- Added feed generator which returns top 10 posts
- Updated feed skeleton to point at a static json file
- Better readme

#### 0.1.0

- RC1
