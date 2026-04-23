const LocationModel = require('../models/LocationModel');

class LocationController {
  constructor(db) {
    this.locationModel = new LocationModel(db, 'tramsac');
  }

  async home(req, res, next) {
    try {
      const tramsac = await this.locationModel.getAllByType('tramsac');
      const baidoxe = await this.locationModel.getAllByType('baidoxe');
      const ttsc = await this.locationModel.getAllByType('ttsc');
      const ttdk = await this.locationModel.getAllByType('ttdk');

      res.render('trangchu', { tramsac, baidoxe, ttsc, ttdk, user: req.session.user });
    } catch (err) {
      next(err);
    }
  }

  async managePage(req, res, next) {
    try {
      res.render('quanlydiadiem', { user: req.session.user });
    } catch (err) {
      next(err);
    }
  }

  async apiGetByType(req, res, next) {
    try {
      const { type } = req.params;
      const data = await this.locationModel.getAllByType(type);
      res.json(data);
    } catch (err) {
      next(err);
    }
  }

  async createLocation(req, res, next) {
    try {
      const type = req.params.loai || req.body.type;
      const { name, diachi, lienhe, giomocua, giodongcua, nhacungcap, lat, lon } = req.body;
      const hinh = req.file ? `/images/${req.file.filename}` : null;

      await this.locationModel.createLocation(type, { name, diachi, lienhe, giomocua, giodongcua, nhacungcap, hinh, lat, lon });
      req.session.message = 'Thêm địa điểm thành công';
      res.redirect('/quanly/diadiem');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = LocationController;
