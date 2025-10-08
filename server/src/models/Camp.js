import pool from '../config/database.js';

class Camp {
  // 모든 캠프 조회
  static async findAll(filters = {}) {
    try {
      let query = 'SELECT * FROM camps WHERE 1=1';
      const params = [];
      let paramIndex = 1;

      // 필터 적용
      if (filters.status) {
        query += ` AND status = $${paramIndex}`;
        params.push(filters.status);
        paramIndex++;
      }

      if (filters.location) {
        query += ` AND location ILIKE $${paramIndex}`;
        params.push(`%${filters.location}%`);
        paramIndex++;
      }

      if (filters.consultant) {
        query += ` AND consultant ILIKE $${paramIndex}`;
        params.push(`%${filters.consultant}%`);
        paramIndex++;
      }

      query += ' ORDER BY created_at DESC';

      const result = await pool.query(query, params);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  // ID로 캠프 조회
  static async findById(id) {
    try {
      const result = await pool.query(
        'SELECT * FROM camps WHERE id = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // 캠프 생성
  static async create(campData) {
    try {
      const {
        name,
        location,
        target,
        period,
        accommodation,
        price,
        consultant,
        link,
        imageUrl
      } = campData;

      const result = await pool.query(
        `INSERT INTO camps 
        (name, location, target, period, accommodation, price, consultant, link, image_url) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
        RETURNING *`,
        [name, location, target, period, accommodation, price, consultant, link, imageUrl]
      );

      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // 캠프 수정
  static async update(id, campData) {
    try {
      const {
        name,
        location,
        target,
        period,
        accommodation,
        price,
        consultant,
        link,
        imageUrl,
        status
      } = campData;

      const result = await pool.query(
        `UPDATE camps 
        SET name = $1, location = $2, target = $3, period = $4, 
            accommodation = $5, price = $6, consultant = $7, link = $8, 
            image_url = $9, status = $10, updated_at = CURRENT_TIMESTAMP 
        WHERE id = $11 
        RETURNING *`,
        [name, location, target, period, accommodation, price, consultant, link, imageUrl, status || 'active', id]
      );

      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // 캠프 삭제
  static async delete(id) {
    try {
      const result = await pool.query(
        'DELETE FROM camps WHERE id = $1 RETURNING *',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

export default Camp;
