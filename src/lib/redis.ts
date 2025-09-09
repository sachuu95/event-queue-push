import Redis from 'ioredis';
const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const redis = new Redis(url);
export default redis;
export { redis };
