/**
 * Nơi xử lý logic (trái tim của backen)
 */

// Step 4: tạo service để xử lý logic chính
import sequelize from "../common/sequelize/connect.sequelize.js"; //Chỉ cần import dòng này thì nó đã kích hoạt các dòng code trong connect.sequelize.js
import { BadRequestException } from "../common/helpers/exception.helper.js";
import tblRole from "../models/role.model.js";
import prisma from "../common/prisma/connect.prisma.js";

const demoService = {
    checkServer: (req) => {
        // throw new BadRequestException("Kết nối thất bại."); // ném lỗi tại nơi cần thiết
        return "Hello World !" //data trả về
    },
    // Gán key query trả ra kết quả
    query: async (req) => {
        // const query = req.query;
        // const SQL = 'SELECT * FROM Roles';
        // console.log("Query:", query);
        // console.log({ query });

        // sequelize.query;
        // Nếu cần metadata thì dùng dòng này:
        // const [results2, metadata] = await sequelize.query('SELECT * FROM foods'); // Raw query - use array destructuring

        // Chỉ cần kết quả truy vấn (select), không cần metadata
        // const results = await sequelize.query(
        //     SQL, { type: sequelize.QueryTypes.SELECT }
        // );

        // console.log('Results:', results);

        // Sequelize Model
        // const roleSequelize = await tblRole.findAll();

        // Prisma Client
        // const roles = await prisma.roles.findMany();
        const rolePrisma = await prisma.roles.findMany();

        // return roleSequelize;
        return { prisma: rolePrisma };
    },
    deleteData: (req) => {
        const maSV = req.params.id;
        console.log(maSV);
        return maSV;
    },
    headers: (req) => {
        const headers = req.headers;
        console.log("HEADERS:", headers);
        return headers;
    },
    body: (req) => {
        try {
            const body = req.body;
            console.log("BODY: ", body);
            return body;
        } catch (error) {
            throw new BadRequestException('Truy vấn body không thành công')
        }
    }
}

// Step 5: cài thư viện sequelize
// npm install --save sequelize (bỏ --save cũng đc)
// npm install --save mysql2 (bỏ --save cũng đc)


export default demoService;