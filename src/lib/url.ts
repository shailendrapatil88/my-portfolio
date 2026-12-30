/** Path to a file in public/, with the site's base in front. */
export const asset = (file: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${file}`;
