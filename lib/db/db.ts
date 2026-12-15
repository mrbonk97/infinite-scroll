import Database from "better-sqlite3";
import { dbInit } from "./db.init";

export const db: Database.Database = new Database("db.sqlite");

dbInit(db);
