import { DatabaseFactory } from './database/DatabaseFactory.js';
import type { Database } from './database/DatabaseInterface.js';
import type { ConnectionConfig } from './types.js';

export class Queue {
  private constructor(
    private name: string,
    private db: Database
  ) {}

  static async create(name: string, connectionConfig: ConnectionConfig) {
    let database = DatabaseFactory.getDatabase(connectionConfig);

    return new Queue(name, database);
  }

  async add(data: Record<string, string | number>) {
    this.db.insert(this.name, data);
  }
}
