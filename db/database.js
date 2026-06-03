const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '..', 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class Database {
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.filePath = path.join(DATA_DIR, `${collectionName}.json`);
    this._ensureFile();
  }

  _ensureFile() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2));
    }
  }

  _read() {
    try {
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  _write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  getAll(query = {}) {
    let data = this._read();
    // Simple filtering
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') {
        data = data.filter(item => {
          const itemVal = String(item[key] || '').toLowerCase();
          return itemVal.includes(String(value).toLowerCase());
        });
      }
    }
    return data;
  }

  getById(id) {
    const data = this._read();
    return data.find(item => item.id === id) || null;
  }

  create(record) {
    const data = this._read();
    const newRecord = {
      id: uuidv4(),
      ...record,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    data.push(newRecord);
    this._write(data);
    return newRecord;
  }

  update(id, updates) {
    const data = this._read();
    const index = data.findIndex(item => item.id === id);
    if (index === -1) return null;
    data[index] = {
      ...data[index],
      ...updates,
      id: data[index].id,
      createdAt: data[index].createdAt,
      updatedAt: new Date().toISOString()
    };
    this._write(data);
    return data[index];
  }

  delete(id) {
    const data = this._read();
    const index = data.findIndex(item => item.id === id);
    if (index === -1) return false;
    data.splice(index, 1);
    this._write(data);
    return true;
  }

  count() {
    return this._read().length;
  }

  aggregate(field) {
    const data = this._read();
    return data.reduce((sum, item) => sum + (parseFloat(item[field]) || 0), 0);
  }

  seed(records) {
    const existing = this._read();
    if (existing.length > 0) return;
    const seeded = records.map(r => ({
      id: uuidv4(),
      ...r,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
    this._write(seeded);
    console.log(`  ✓ Seeded ${seeded.length} records into "${this.collectionName}"`);
  }
}

module.exports = Database;
