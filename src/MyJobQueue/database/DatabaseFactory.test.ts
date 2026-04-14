vi.mock('./RedisDatabase.js', () => {
  return {
    RedisDatabase: vi.fn(
      class {
        constructor(config: any) {}
      }
    ),
  };
});

import { DatabaseFactory } from './DatabaseFactory.js';
import { RedisDatabase } from './RedisDatabase.js';

describe('DatabaseFactory class behaviour', () => {
  it('should return RedisDatabase instance', async () => {
    let connectionConfig = {
      host: 'localhost',
      port: 8080,
      dialect: 'redis',
    };

    const database = DatabaseFactory.getDatabase(connectionConfig as any);

    expect(RedisDatabase).toHaveBeenCalledWith(connectionConfig);
    expect(database).toBeInstanceOf(RedisDatabase);
  });

  it('should throw unhandled dialect error', async () => {
    let connectionConfig = {
      host: 'localhost',
      port: 8080,
      dialect: 'postgres',
    };

    expect(() => {
      DatabaseFactory.getDatabase(connectionConfig as any);
    }).toThrow(`Unhandled connection dialect: ${connectionConfig.dialect}`);
  });
});
