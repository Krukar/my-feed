import * as fs from 'fs';
import * as path from 'path';

const get_image_blob = async (accessJwt: any) => {
    const image_path = path.resolve(__dirname, '../../data/drake.jpg');

    const image_bytes = fs.readFileSync(image_path);

    const res = await fetch(
        'https://bsky.social/xrpc/com.atproto.repo.uploadBlob',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'image/jpeg', // or image/png
                Authorization: `Bearer ${accessJwt}`,
            },
            body: image_bytes,
        },
    );

    if (!res.ok) throw new Error(`Upload failed: ${res.status}`);

    // @ts-ignore
    const { blob } = await res.json();

    return blob;
};

export default get_image_blob;
