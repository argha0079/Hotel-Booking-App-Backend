import type { QueryInterface } from "sequelize";

export default {
  async up (queryInterface: QueryInterface) {
    //GENERATED ALWAYS / BY DEFAULT AS IDENTITY
    await queryInterface.sequelize.query(`
        CREATE TABLE IF NOT EXISTS hotels(
          id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          address VARCHAR(255) NOT NULL,
          location VARCHAR(255) NOT NULL,
          created_at TIMESTAMPTZ DEFAULT NOW(), 
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);
 },

  async down (queryInterface: QueryInterface) {
    await queryInterface.sequelize.query(
      `DROP TABLE IF EXISTS hotels;`
    );
     }
};
