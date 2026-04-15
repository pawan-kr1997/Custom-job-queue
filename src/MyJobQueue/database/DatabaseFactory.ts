import type { ConnectionConfig } from '../types.js';
import { BufferedDatabase } from './BufferedDatabase.js';
import { RedisDatabase } from './RedisDatabase.js';

export class DatabaseFactory {
  static getDatabase(connectionConfig: ConnectionConfig) {
    switch (connectionConfig.dialect) {
      case 'redis':
        const redisDb = new RedisDatabase(connectionConfig);
        const bufferedRedisDb = new BufferedDatabase(redisDb);
        return bufferedRedisDb;

      default:
        throw new Error(`Unhandled connection dialect: ${connectionConfig.dialect}`);
    }
  }
}
