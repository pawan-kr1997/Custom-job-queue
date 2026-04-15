export interface Database {
  isConnected: () => Promise<boolean>;
  disconnect: () => Promise<void>;

  insert: (name: string, data: Record<string, string | number>) => void;
  get: (
    name: string,
    groupName: string,
    consumerName: string,
    count?: number
  ) => Promise<
    | {
        id: string;
        data: Record<string, string | number>;
      }[]
    | undefined
  >;

  addConsumerGroup: (name: string, groupName: string) => Promise<void>;
  deleteConsumerGroup: (name: string, groupName: string) => Promise<void>;

  addConsumer: (name: string, groupName: string, consumerName: string) => Promise<void>;
  deleteConsumer: (name: string, groupName: string, consumerName: string) => Promise<void>;
}
