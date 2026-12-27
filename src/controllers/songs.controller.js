const Song = require('../models/songs.model');

function getInfo(req, res) {
  res.status(200).json({
    name: 'Medina Alish',
    group: 'SE-2538',
    variant: 7,
    resource: 'songs',
    endpoints: [
      'GET    /',
      'GET    /api/songs',
      'GET    /api/songs?artist=<value>',
      'GET    /api/songs/:id',
      'POST   /api/songs',
      'PUT    /api/songs/:id',
      'PATCH  /api/songs/:id',
      'DELETE /api/songs/:id',
    ],
  });
}

async function listSongs(req, res) {
  const data = await Song.list(req.query.artist);
  res.status(200).json({ count: data.length, data });
}

async function getSong(req, res) {
  const record = await Song.findById(req.params.id);
  if (!record) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.status(200).json({ data: record });
}

async function createSong(req, res) {
  const record = await Song.create(req.validatedBody);
  res.set('Location', `/api/songs/${record.id}`);
  res.status(201).json({ data: record });
}

async function replaceSong(req, res) {
  const updated = await Song.replace(req.params.id, req.validatedBody);
  if (!updated) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.status(200).json({ data: updated });
}

async function patchSong(req, res) {
  const updated = await Song.patch(req.params.id, req.validatedBody);
  if (!updated) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.status(200).json({ data: updated });
}

async function deleteSong(req, res) {
  const ok = await Song.remove(req.params.id);
  if (!ok) {
    return res.status(404).json({
      error: { status: 404, message: 'Record not found' },
    });
  }
  res.status(204).end();
}

module.exports = {
  getInfo,
  listSongs,
  getSong,
  createSong,
  replaceSong,
  patchSong,
  deleteSong,
};