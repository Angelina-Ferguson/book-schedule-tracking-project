//drizzle / db imports
import 'dotenv/config.js'
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { eq } from 'drizzle-orm';
import { users, playlists, books, authors } from '../db/schema.js';
import * as userQueries from '../db/queries/userQueries/queryInsertUser.js';

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || "3306", 10)
});

export async function createUser(req, res, next) {
  try {
    if (req.username != "" && req.password !="" && req.email !="" ){
      userQueries.queryInsertUser(req);
      res.send(JSON.stringify({"Response" : "200", "Message": `${req.username} was created successfully!`}))
    } else {
      throw new Error("One or more user credential fields are empty.")
    }
  }
  catch (e) {
    res.send(JSON.stringify({"Response" : "401", "Message": e}))
  }
}

export function getUsers() {
    const db = drizzle(connection);
    return db.select().from(users);
}

export function isValidUser(credentials) {
    const db = drizzle(connection);
    const result = db.select(credentials.username, credentials.password).from(users)
    if (result.length > 0 ){
      return 1;
    }
    return 0;

}