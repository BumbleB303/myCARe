const BaseModel = require('./BaseModel');

class LocationModel extends BaseModel {
  constructor(db, table) {
    super(db, table);
  }

  static getTableForType(type) {
    const map = {
      tramsac: 'tramsac',
      ttsc: 'ttsc',
      baidoxe: 'baidoxe',
      ttdk: 'ttdk',
    };
    return map[type] || null;
  }

  async getAllByType(type) {
    const table = LocationModel.getTableForType(type);
    if (!table) throw new Error('Loại địa điểm không hợp lệ');
    const q = `SELECT gid, ${this.getSelectFields(type)} FROM ${table} ORDER BY gid ASC`;
    const res = await this.db.query(q);
    return res.rows;
  }

  getSelectFields(type) {
    const map = {
      tramsac: 'tentram as name, diachi, lienhe, giomocua, giodongcua, nhacungcap, hinhtram as hinh, lat, lon',
      ttsc: 'tentt as name, diachitt as diachi, lienhett as lienhe, giomott as giomocua, giodongtt as giodongcua, hinhanhtt as hinh, lat, lon',
      baidoxe: 'tenbai as name, diachi, lienhe, giomocua, giodongcua, hinhanhbai as hinh, lat, lon',
      ttdk: 'tenttdk as name, diachi, lienhe, giomocua, giodongcua, hinhanh as hinh, lat, lon',
    };
    return map[type] || '*';
  }

  async createLocation(type, data) {
    const table = LocationModel.getTableForType(type);
    if (!table) throw new Error('Loại địa điểm không hợp lệ');

    // Build insert based on type
    let q = '';
    let vals = [];

    if (type === 'tramsac') {
      q = `INSERT INTO ${table} (tentram, diachi, lienhe, giomocua, giodongcua, nhacungcap, hinhtram, lat, lon) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`;
      vals = [data.name, data.diachi, data.lienhe, data.giomocua, data.giodongcua, data.nhacungcap || null, data.hinh || null, data.lat || null, data.lon || null];
    } else if (type === 'ttsc') {
      q = `INSERT INTO ${table} (tentt, diachitt, lienhett, giomott, giodongtt, hinhanhtt, lat, lon) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`;
      vals = [data.name, data.diachi, data.lienhe, data.giomocua, data.giodongcua, data.hinh || null, data.lat || null, data.lon || null];
    } else if (type === 'baidoxe') {
      q = `INSERT INTO ${table} (tenbai, diachi, lienhe, giomocua, giodongcua, hinhanhbai, lat, lon) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`;
      vals = [data.name, data.diachi, data.lienhe, data.giomocua, data.giodongcua, data.hinh || null, data.lat || null, data.lon || null];
    } else if (type === 'ttdk') {
      q = `INSERT INTO ${table} (tenttdk, diachi, lienhe, giomocua, giodongcua, hinhanh, lat, lon) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`;
      vals = [data.name, data.diachi, data.lienhe, data.giomocua, data.giodongcua, data.hinh || null, data.lat || null, data.lon || null];
    }

    const res = await this.db.query(q, vals);
    return res.rows[0];
  }
}

module.exports = LocationModel;
