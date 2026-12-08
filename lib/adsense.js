const publisherId = process.env.ADSENSE_PUBLISHER_ID?.trim();

export const adsensePublisherId = /^pub-[0-9]{16}$/.test(publisherId) ? publisherId : null;
