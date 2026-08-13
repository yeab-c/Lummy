import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runSchema() {
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');

    try {
        await pool.query(schema);
        console.log('Schema created successfully');
    } catch (err) {
        console.error('Error creating schema:', err);
    } finally {
        await pool.end();
    }
};

runSchema();