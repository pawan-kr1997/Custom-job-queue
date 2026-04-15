vi.mock('./BufferedDatabase.js', () => {
  return {
    BufferedDatabase: vi.fn(
      class {
        constructor(db: any) {}
      }
    ),
  };
});

vi.mock('./RedisDatabase.js', () => {
  return {
    RedisDatabase: vi.fn(
      class {
        constructor(config: any) {}
      }
    ),
  };
});

import { BufferedDatabase } from './BufferedDatabase.js';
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

    const redisDatabaseInstance = vi.mocked(RedisDatabase).mock.instances[0];

    expect(BufferedDatabase).toHaveBeenCalledWith(redisDatabaseInstance);
    expect(database).toBeInstanceOf(BufferedDatabase);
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
