/**
 * Nơi bắt tín hiệu Router
 */
import express from "express";

// Step 4: import controller vào đây
import demoController from "../controllers/demo.controller.js";
import { UnAuthorizedException } from "../common/helpers/exception.helper.js";

// Step 1:
const demoRouter = express.Router();

// ADD API HERE
/**
 * GET: first api basic
 */
demoRouter.get('/', demoController.checkServer);


/**
 * PUT: Headers
 */
demoRouter.put('/headers', demoController.headers);

/**
 * GET: query data
 * !Từ router muốn qua Controller thì phải qua các Middlewares, Middleware nằm giữa ROUTER & CONTROLLER
 */
demoRouter.get('/query',
    (req, res, next) => {
        console.log("Bạn đang ở Middleware 1");

        const payload = "user_banned";
        req.payload = payload; // chuyển dữ liệu qua middleware 2

        next(); // next sang Middleware 2
    }, // !đây là middleware
    (req, res, next) => {
        console.log("Bạn đang ở Middleware 2");

        console.log("Dữ liệu Payload từ Middleware 1:", req.payload);

        // // Xử lý gì đó:
        // if (req.payload === "user_banned") {
        //     // !Xử lý gọi exception.helper.js; phải import UnAuthorizedException
        //     throw new UnAuthorizedException("User đã bị banned!");
        //     // throw new Error("User bị banned rồi má ơi"); // !khi có throw error thì nó sẽ ko qua các mid sau, mà đi thẳng xuống mid đặc biệt (mid xử lý lỗi)
        //     return; //Phải có return để ngắt dòng không cho xuống mid 3. Thường thì dùng throw error chứ ko dùng return này.
        // }

        next(); // next sang Middleware 3
    }, // !đây là middleware
    (req, res, next) => {
        console.log("Bạn đang ở Middleware 3");

        next(); // next sang Controller Query
    },

    demoController.query); // Step 4: Gán demoController tại đây

/**
 * POST: Body
 */
// demoRouter.post('/body', (req, res) => {
//     const body = req.body;

//     console.log("BODY: ", body)

//     res.json({
//         thongBao: "Nhận data từ Body",
//         data: body
//     });
// });
demoRouter.post('/body', demoController.body); // Code chỉ còn 1 dòng, rất gọn.

/**
 * DELETE: Parameters
 */
demoRouter.delete('/delete/:id', demoController.deleteData);


// Step 1: export demoRouter để bên rootRouter nhận (import)
export default demoRouter;
