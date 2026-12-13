import { DatabaseSync } from 'node:sqlite';

export type Db = DatabaseSync;

export function openDatabase(): Db {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, token TEXT NOT NULL UNIQUE, role TEXT NOT NULL);
    CREATE TABLE orders (id INTEGER PRIMARY KEY, owner_id INTEGER NOT NULL, item TEXT NOT NULL, total REAL NOT NULL);
    CREATE TABLE invoices (id INTEGER PRIMARY KEY, owner_id INTEGER NOT NULL, amount REAL NOT NULL, note TEXT NOT NULL);
    INSERT INTO users VALUES (1, 'alice', 'alice-demo-token', 'customer'), (2, 'bob', 'bob-demo-token', 'customer'), (3, 'carol', 'carol-demo-token', 'support');
    INSERT INTO orders VALUES (1, 1, 'Desk lamp', 39.5), (2, 1, 'Notebook', 4.25), (3, 2, 'SYNTHETIC_BOB_ORDER', 999), (4, 1, 'O''Brien mug', 12);
    INSERT INTO invoices VALUES (101, 1, 44.75, 'Alice invoice'), (102, 2, 999, 'SYNTHETIC_BOB_INVOICE');
  `);
  return db;
}
