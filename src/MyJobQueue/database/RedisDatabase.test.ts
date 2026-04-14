import { Redis } from 'ioredis';
import { RedisDatabase } from './RedisDatabase.js';

describe('RedisDatabase Behavior', () => {
  let redisDatabase: RedisDatabase;
  let rawRedis: Redis;
  const streamKey = 'users-test';
  const groupName = 'users-test-group';
  const consumerName = 'test-consumer';

  beforeAll(async () => {
    redisDatabase = new RedisDatabase({ host: 'localhost', port: 6379 });
    rawRedis = new Redis({ host: 'localhost', port: 6379 });

    await rawRedis.flushdb();
  });

  afterAll(async () => {
    await rawRedis.quit();
    await redisDatabase.disconnect();
  });

  it('should perform full workflow: insert, create group, read messages', async () => {
    await redisDatabase.insert(streamKey, { name: 'Tester', emal: 'tester@test.xyz' });
    await redisDatabase.insert(streamKey, { name: 'TesterNew', emal: 'tester.new@test.xyz' });

    await redisDatabase.addConsumerGroup(streamKey, groupName);
    await redisDatabase.addConsumer(streamKey, groupName, consumerName);

    const data = await redisDatabase.get(streamKey, groupName, consumerName, 5);

    expect(data).toHaveLength(2);
    expect(data![0]!.data).toEqual({ name: 'Tester', emal: 'tester@test.xyz' });
    expect(data![1]!.data).toEqual({ name: 'TesterNew', emal: 'tester.new@test.xyz' });
  });
});
