import type { QueryInterface } from "sequelize";

export default {
  async up(queryInterface: QueryInterface) {
    await queryInterface.sequelize.query(`
        ALTER TABLE hotels
          ADD COLUMN deleted_at TIMESTAMPTZ;
      `)

  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.sequelize.query(`
        ALTER TABLE hotels
          DROP COLUMN deleted_at;
      `)
  }
};
