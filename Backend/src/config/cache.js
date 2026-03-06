import Redis from "ioredis";

const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD,
});

redis.on("connect", () => {
    console.log("Redis server connected");
});

redis.on("error", (err) => {
    console.log("Redis server error", err);
});

export default redis;