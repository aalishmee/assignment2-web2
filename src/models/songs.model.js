const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'songs.json');

const ALLOWED_FIELDS = ['title', 'artist', 'genre', 'durationSec'];

async function readAll() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    if (err.code === 'ENOENT') {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, '[]', 'utf8');
      return [];
    }
    throw err;
  }
}

async function writeAll(records) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), 'utf8');
}

function validateSong(body, mode) {
  const errors = [];
  const value = {};

  for (const field of ['title', 'artist', 'genre']) {
    const has = Object.prototype.hasOwnProperty.call(body, field);
    if (mode === 'full' || has) {
      if (body[field] === undefined || body[field] === null || body[field] === '') {
        errors.push(`${field} is required`);
      } else if (typeof body[field] !== 'string') {
        errors.push(`${field} must be a string`);
      } else if (body[field].trim().length === 0) {
        errors.push(`${field} must not be blank`);
      } else {
        value[field] = body[field];
      }
    }
  }

  const hasDuration = Object.prototype.hasOwnProperty.call(body, 'durationSec');
  if (mode === 'full' || hasDuration) {
    if (body.durationSec === undefined || body.durationSec === null) {
      errors.push('durationSec is required');
    } else if (!Number.isInteger(body.durationSec)) {
      errors.push('durationSec must be an integer');
    } else if (body.durationSec <= 0) {
      errors.push('durationSec must be greater than 0');
    } else {
      value.durationSec = body.durationSec;
    }
  }

  if (mode === 'partial' && Object.keys(value).length === 0 && errors.length === 0) {
    errors.push('at least one field to update is required');
  }

  return errors.length > 0
    ? { valid: false, errors }
    : { valid: true, value };
}

async function list(filterArtist) {
  const all = await readAll();
  if (filterArtist === undefined || filterArtist === null) return all;
  const needle = String(filterArtist).toLowerCase();
  return all.filter(
    (s) => typeof s.artist === 'string' && s.artist.toLowerCase() === needle
  );
}

async function findById(id) {
  const all = await readAll();
  return all.find((s) => s.id === id) || null;
}

async function create(validValue) {
  const all = await readAll();
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    ...validValue,
    createdAt: now,
    updatedAt: now,
  };
  all.push(record);
  await writeAll(all);
  return record;
}

async function replace(id, validValue) {
  const all = await readAll();
  const index = all.findIndex((s) => s.id === id);
  if (index === -1) return null;

  const existing = all[index];
  const updated = {
    id: existing.id,
    ...validValue,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  all[index] = updated;
  await writeAll(all);
  return updated;
}

async function patch(id, validValue) {
  const all = await readAll();
  const index = all.findIndex((s) => s.id === id);
  if (index === -1) return null;

  const updated = {
    ...all[index],
    ...validValue,
    updatedAt: new Date().toISOString(),
  };
  all[index] = updated;
  await writeAll(all);
  return updated;
}

async function remove(id) {
  const all = await readAll();
  const index = all.findIndex((s) => s.id === id);
  if (index === -1) return false;
  all.splice(index, 1);
  await writeAll(all);
  return true;
}

module.exports = {
  ALLOWED_FIELDS,
  validateSong,
  list,
  findById,
  create,
  replace,
  patch,
  remove,
};