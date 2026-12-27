import fs from 'fs';
import path from 'path';

export type PostMetadata = {
  title: string;
  date: string;
  summary: string;
  image?: string;
  tags: string[];
  readTime: string;
  draft: boolean;
};

export type Post = {
  slug: string;
  metadata: PostMetadata;
  content: string;
};

function parseFrontmatter(fileContent: string) {
  let frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
  let match = frontmatterRegex.exec(fileContent);
  let frontMatterBlock = match![1];
  let content = fileContent.replace(frontmatterRegex, '').trim();
  let frontMatterLines = frontMatterBlock.trim().split('\n');

  const metadata: Partial<PostMetadata> = {};

  frontMatterLines.forEach((line) => {
    let [key, ...valueArr] = line.split(': ');
    let value = valueArr.join(': ').trim();
    value = value.replace(/^['"](.*)['"]$/, '$1'); // Remove quotes

    if (key.trim() === 'draft') {
      metadata.draft = value.toLowerCase() === 'true';
    } else if (key.trim() !== 'tags') {
      metadata[key.trim() as keyof Omit<PostMetadata, 'tags' | 'draft'>] =
        value;
    } else {
      metadata['tags'] = value
        .split(',')
        .map((tag) => tag.trim().toLowerCase());
    }
  });

  const WORDS_PER_MINUTE = 300;

  let readTime;

  let textLength = content.split(' ').length;

  if (textLength > 0) {
    let value = Math.ceil(textLength / WORDS_PER_MINUTE);
    readTime = `${value} min read`;
  }

  const completeMetadata: PostMetadata = {
    ...metadata,
    readTime,
    tags: metadata.tags || [],
    draft: metadata.draft ?? false,
  } as PostMetadata;

  return { metadata: completeMetadata, content };
}

function getMDXFiles(dir) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

function readMDXFile(filePath) {
  let rawContent = fs.readFileSync(filePath, 'utf-8');
  return parseFrontmatter(rawContent);
}

function getMDXData(dir) {
  let mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    let { metadata, content } = readMDXFile(path.join(dir, file));
    let slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

// Drafts stay visible under `next dev` so they can be previewed, and are left
// out of every production page, the sitemap and the RSS feed.
const SHOW_DRAFTS = process.env.NODE_ENV === 'development';

export function getBlogPosts() {
  return getMDXData(path.join(process.cwd(), 'app', 'blog', 'posts'))
    .filter((post) => SHOW_DRAFTS || !post.metadata.draft)
    .sort((a, b) => {
      if (new Date(a.metadata.date) > new Date(b.metadata.date)) {
        return -1;
      }
      return 1;
    });
}

export function getLastThreeBlogPosts() {
  return getBlogPosts().slice(0, 3);
}

export function getBlogPostByTag(tag: string): any {
  const allPosts = getBlogPosts();
  return tag === ''
    ? allPosts
    : allPosts.filter((post) => post.metadata.tags.includes(tag));
}

export function formatDate(date: string, includeRelative = false) {
  let currentDate = new Date();
  if (!date.includes('T')) {
    date = `${date}T00:00:00`;
  }
  let targetDate = new Date(date);

  let yearsAgo = currentDate.getFullYear() - targetDate.getFullYear();
  let monthsAgo = currentDate.getMonth() - targetDate.getMonth();
  let daysAgo = currentDate.getDate() - targetDate.getDate();

  let formattedDate = '';

  if (yearsAgo > 0) {
    formattedDate = `${yearsAgo}y ago`;
  } else if (monthsAgo > 0) {
    formattedDate = `${monthsAgo}mo ago`;
  } else if (daysAgo > 0) {
    formattedDate = `${daysAgo}d ago`;
  } else {
    formattedDate = 'Today';
  }

  let fullDate = targetDate.toLocaleString('en-us', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (!includeRelative) {
    return fullDate;
  }

  return `${fullDate} (${formattedDate})`;
}

// "May 02, 2025" — the Construct list date (uppercased by CSS).
export function formatListDate(date: string) {
  if (!date.includes('T')) {
    date = `${date}T00:00:00`;
  }
  return new Date(date).toLocaleString('en-us', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}
