class BaseModel {
  constructor(db, tableName) {
    this.db = db;
    this.tableName = tableName;
  }

  async findAll() {
    const q = `SELECT * FROM ${this.tableName} ORDER BY gid ASC`;
    const res = await this.db.query(q);
    return res.rows;
  }

  async findById(id) {
    const q = `SELECT * FROM ${this.tableName} WHERE gid = $1 OR id = $1`;
    const res = await this.db.query(q, [id]);
    return res.rows[0] || null;
  }

  async delete(id) {
    const q = `DELETE FROM ${this.tableName} WHERE gid = $1 OR id = $1 RETURNING *`;
    const res = await this.db.query(q, [id]);
    return res.rows[0] || null;
  }
}

module.exports = BaseModel;
