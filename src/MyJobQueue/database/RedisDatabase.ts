import { EventEmitter } from 'node:events';
import type { Database } from './DatabaseInterface.js';
import { Redis } from 'ioredis';

type ConnectionConfig = {
  host: string;
  port: number;
};

export class RedisDatabase extends EventEmitter implements Database {
  private connectionConfig: ConnectionConfig;
  private db: Redis;
  private _isConnected = false;

  constructor(connectionConfig: ConnectionConfig) {
    super();
    this.connectionConfig = connectionConfig;
    this.db = new Redis(this.connectionConfig);

    this.db.on('connect', () => {
      this._isConnected = true;
      this.emit('connected');
    });

    this.db.on('close', () => {
      this._isConnected = false;
    });

    this.db.on('error', err => {
      console.log(`Redis error occured: ${err}`);
    });
  }

  async insert(streamKey: string, data: Record<string, string | number>) {
    try {
      const fields = Object.entries(data).flat();
      await this.db.xadd(streamKey, '*', ...fields);
    } catch (err) {
      console.log(`Error while inserting data: ${err}`);
    }
  }

  async get(streamKey: string, groupName: string, consumerName: string, count = 1) {
    try {
      const results = await this.db.xreadgroup(
        'GROUP',
        groupName,
        consumerName,
        'COUNT',
        count,
        'BLOCK',
        5000,
        'STREAMS',
        streamKey,
        '>'
      );

      if (!results?.length) {
        return [];
      }

      const [_streamName, messages] = results[0] as [string, Array<[string, string[]]>];

      return messages.map(([messageId, rawFields]: [string, string[]]) => {
        const data: Record<string, string> = {};

        for (let i = 0; i < rawFields.length; i += 2) {
          const key = rawFields[i];
          const value = rawFields[i + 1];

          if (key !== undefined && value !== undefined) {
            data[key] = value;
          }
        }

        return { id: messageId, data };
      });
    } catch (err) {
      console.log(`Error while fetching data: ${err}`);
    }
  }

  async addConsumerGroup(streamKey: string, groupName: string) {
    try {
      await this.db.xgroup('CREATE', streamKey, groupName, '0', 'MKSTREAM');
    } catch (err) {
      console.log(`Error while adding a consumer group: ${err}`);
    }
  }

  async deleteConsumerGroup(streamKey: string, groupName: string) {
    try {
      await this.db.xgroup('DESTROY', streamKey, groupName);
    } catch (err) {
      console.log(`Error while deleting a consumer group: ${err}`);
    }
  }

  async addConsumer(streamKey: string, groupName: string, consumerName: string) {
    try {
      await this.db.xgroup('CREATECONSUMER', streamKey, groupName, consumerName);
    } catch (err) {
      console.log(`Error while adding a consumer: ${err}`);
    }
  }

  async deleteConsumer(streamKey: string, groupName: string, consumerName: string) {
    try {
      await this.db.xgroup('DELCONSUMER', streamKey, groupName, consumerName);
    } catch (err) {
      console.log(`Error while deleting a consumer: ${err}`);
    }
  }

  async disconnect() {
    await this.db.quit();
  }

  async isConnected() {
    return this._isConnected;
  }
}
