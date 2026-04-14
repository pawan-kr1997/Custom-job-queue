import type { ConnectionConfig } from '../types.js';
import { RedisDatabase } from './RedisDatabase.js';

export class DatabaseFactory {
  static getDatabase(connectionConfig: ConnectionConfig) {
    switch (connectionConfig.dialect) {
      case 'redis':
        return new RedisDatabase(connectionConfig);

      default:
        throw new Error(`Unhandled connection dialect: ${connectionConfig.dialect}`);
    }
  }
}
