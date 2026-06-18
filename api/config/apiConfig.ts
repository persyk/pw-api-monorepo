import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const defaultBaseURL = 'https://petstore.swagger.io/v2';

export const apiConfig = {
  baseURL: (process.env.PETSTORE_BASE_URL ?? defaultBaseURL).replace(/\/$/, ''),
};
