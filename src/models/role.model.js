import { DataTypes } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";


// CODE FIRST: tạo Table bên dưới code
const tblRole = sequelize.define('tblRole',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        isActvie: {
            type: DataTypes.BOOLEAN,
            defaultValue: 1, // 1: true; 0: false

        },
        deletedBy: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            allowNull: false
        },
        isDeleted: {
            type: DataTypes.BOOLEAN,
            defaultValue: 0,
            allowNull: false
        },
        deletedAt: {
            type: "TIMESTAMP",
            allowNull: true,
            defaultValue: null
        },
        createdAt: {
            type: "TIMESTAMP",
            allowNull: false,
            defaultValue: sequelize.literal("CURRENT_TIMESTAMP")
        },
        updatedAt: {
            type: "TIMESTAMP",
            allowNull: false,
            defaultValue: sequelize.literal("CURRENT_TIMESTAMP")
        }
    },
    {
        tableName: "tblRoles",
        timestamps: false
    }
);

// Tạo Table trong db
await tblRole.sync(); // khi gọi dòng này thì code sẽ chưa tạo table trong db, phải import tblRole trong file demo.service.js thì mới thực thi tạo table trong db.

//Insert data vào table tblRole
const roleAdmin = await tblRole.findByPk(1);
const roleUser = await tblRole.findByPk(2);

if (!roleAdmin) {
    await tblRole.create({
        id: 1,
        name: 'role_admin',
        description: 'Administrator Role'
    });
}

if (!roleUser) {
    await tblRole.create({
        id: 2,
        name: 'role_user',
        description: 'User Role'
    });
}

export default tblRole;