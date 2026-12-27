const { validateSong } = require('../models/songs.model');

function validate(mode) {
  return (req, res, next) => {
    const result = validateSong(req.body || {}, mode);
    if (!result.valid) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: result.errors,
        },
      });
    }
    req.validatedBody = result.value;
    next();
  };
}

module.exports = validate;