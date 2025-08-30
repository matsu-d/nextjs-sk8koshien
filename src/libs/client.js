import { createClient } from 'microcms-js-sdk';

export const client = createClient({
    serviceDomain: "blog-next-md",
    // serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
    apiKey: process.env.MICROCMS_API_KEY,
});