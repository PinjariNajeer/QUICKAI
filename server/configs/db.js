// const { neon } = require("@neondatabase/serverless");
import { neon } from "@neondatabase/serverless";
const sql = neon(`${process.env.DATABASE_URL}`);

export default sql;
