const express = require('express');
const router = express.Router();
const LocationController = require('../controllers/LocationController');
const upload = require('../config/multer');

module.exports = (db) => {
  const controller = new LocationController(db);

  router.get('/', (req, res, next) => controller.home(req, res, next));
  router.get('/quanly', (req, res, next) => controller.managePage(req, res, next));
  router.get('/api/diadiem/:type', (req, res, next) => controller.apiGetByType(req, res, next));
  router.post('/themdiadiem/:loai', upload.single('hinhanh'), (req, res, next) => controller.createLocation(req, res, next));

  return router;
};
