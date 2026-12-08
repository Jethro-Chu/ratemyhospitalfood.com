const productionPublisherId = "pub-7883221856621697";
const publisherId =
  process.env.ADSENSE_PUBLISHER_ID?.trim() ||
  (process.env.VERCEL_ENV === "production" ? productionPublisherId : null);

export const adsensePublisherId = /^pub-[0-9]{16}$/.test(publisherId) ? publisherId : null;
