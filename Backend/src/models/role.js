import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js"; // ensure you have db.js setup

class Role extends Model {}

Role.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: "Role",
    tableName: "roles",
    timestamps: false, // no createdAt, updatedAt
  }
);

export default Role;
