const cache = new Map(); // file नावे unique आहेत, त्यामुळे size बदलत नाही

// Cloudinary file चा size (bytes). मिळाला नाही तर null — UI size दाखवत नाही.
const fileSize = async (url) => {
  if (cache.has(url)) return cache.get(url);
  try {
    if (new URL(url).origin !== "https://res.cloudinary.com") return null;
    const res = await fetch(url, { method: "HEAD", redirect: "error", signal: AbortSignal.timeout(4000) });
    const size = res.ok ? Number(res.headers.get("content-length")) || null : null;
    if (size) cache.set(url, size);
    return size;
  } catch {
    return null;
  }
};

module.exports = { fileSize };
