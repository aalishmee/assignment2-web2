const express = require('express');
const controller = require('../controllers/songs.controller');
const validate = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(controller.listSongs)
  .post(validate('full'), controller.createSong)
  .all((req, res) => {
    res.set('Allow', 'GET, POST');
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  });

router
  .route('/:id')
  .get(controller.getSong)
  .put(validate('full'), controller.replaceSong)
  .patch(validate('partial'), controller.patchSong)
  .delete(controller.deleteSong)
  .all((req, res) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE');
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  });

module.exports = router;