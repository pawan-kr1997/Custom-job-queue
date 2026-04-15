import EventEmitter from 'node:events';
import type { Database } from './DatabaseInterface.js';

type OperationItem = () => void;

type DatabaseWithEvent = Database & EventEmitter;

type GetResult =
  | {
      id: string;
      data: Record<string, string | number>;
    }[]
  | undefined;

export class BufferedDatabase implements Database {
  private operationQueue: OperationItem[] = [];
  private db: DatabaseWithEvent;

  constructor(database: DatabaseWithEvent) {
    this.db = database;

    this.db.on('connected', () => {
      this.flush();
    });
  }

  flush() {
    while (this.operationQueue.length && this.isConnected()) {
      const operationItem = this.operationQueue.shift();

      if (!operationItem) continue;

      try {
        operationItem();
      } catch (err) {
        this.operationQueue.unshift(operationItem);
      }
    }
  }

  isConnected() {
    return this.db.isConnected();
  }

  async insert(streamKey: string, data: Record<string, string | number>) {
    if (!this.db.isConnected) {
      this.operationQueue.push(() => {
        this.db.insert(streamKey, data);
      });
      return;
    }

    this.db.insert(streamKey, data);
  }

  async get(streamKey: string, groupName: string, consumerName: string, count = 1) {
    if (!this.db.isConnected()) {
      return new Promise<GetResult>((resolve, reject) => {
        const operation = () => {
          this.db.get(streamKey, groupName, consumerName, count).then(resolve, reject);
        };

        this.operationQueue.push(operation);
      });
    }

    return this.db.get(streamKey, groupName, consumerName, count);
  }

  async addConsumerGroup(streamKey: string, groupName: string) {
    if (!this.db.isConnected) {
      this.operationQueue.push(() => {
        this.db.addConsumerGroup(streamKey, groupName);
      });
      return;
    }

    this.db.addConsumerGroup(streamKey, groupName);
  }

  async deleteConsumerGroup(streamKey: string, groupName: string) {
    if (!this.db.isConnected) {
      this.operationQueue.push(() => {
        this.db.deleteConsumerGroup(streamKey, groupName);
      });
      return;
    }

    this.db.deleteConsumerGroup(streamKey, groupName);
  }

  async addConsumer(streamKey: string, groupName: string, consumerName: string) {
    if (!this.db.isConnected) {
      this.operationQueue.push(() => {
        this.db.addConsumer(streamKey, groupName, consumerName);
      });
      return;
    }

    this.db.addConsumer(streamKey, groupName, consumerName);
  }

  async deleteConsumer(streamKey: string, groupName: string, consumerName: string) {
    if (!this.db.isConnected) {
      this.operationQueue.push(() => {
        this.db.deleteConsumer(streamKey, groupName, consumerName);
      });
      return;
    }

    this.db.deleteConsumer(streamKey, groupName, consumerName);
  }

  async disconnect() {
    if (!this.db.isConnected) {
      this.operationQueue.push(() => {
        this.db.disconnect();
      });
      return;
    }

    this.db.disconnect();
  }
}
