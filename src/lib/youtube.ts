export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  thumbnailUrl: string;
  watchUrl: string;
  description?: string;
}

function decodeXml(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function extractTag(block: string, tag: string): string | undefined {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeXml(match[1].trim()) : undefined;
}

function parseFeed(xml: string): YouTubeVideo[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) ?? [];

  return entries.flatMap((entry) => {
      const id =
        extractTag(entry, "yt:videoId") ??
        entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = extractTag(entry, "title");
      const publishedAt = extractTag(entry, "published");
      const thumbnailUrl = entry.match(
        /<media:thumbnail[^>]+url="([^"]+)"/i
      )?.[1];
      const description = entry.match(
        /<media:description>([\s\S]*?)<\/media:description>/i
      )?.[1];

      if (!id || !title || !publishedAt || !thumbnailUrl) {
        return [];
      }

      return [
        {
          id,
          title: decodeXml(title),
          publishedAt,
          thumbnailUrl,
          watchUrl: `https://www.youtube.com/watch?v=${id}`,
          description: description
            ? decodeXml(description).split("\n")[0].slice(0, 200)
            : undefined,
        },
      ];
    });
}

export async function getSamvaadVideos(
  channelId: string
): Promise<YouTubeVideo[]> {
  const response = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
    {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; RamaiBot/1.0)" },
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error(`YouTube feed failed: ${response.status}`);
  }

  const xml = await response.text();
  return parseFeed(xml);
}
