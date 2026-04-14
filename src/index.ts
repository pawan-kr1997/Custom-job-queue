import { faker } from '@faker-js/faker';

import { RedisDatabase } from './MyJobQueue/index.js';

let connectionConfig = {
  host: 'localhost',
  port: 6379,
};

const redisDatabase = new RedisDatabase(connectionConfig);

// for (let i = 0; i < 20; i++) {
//   let user = {
//     name: faker.internet.username(),
//     email: faker.internet.email(),
//   };

//   await redisDatabase.insert('users', user);
// }
