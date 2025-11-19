/**
 * Xử lý Nhận & trả dữ liệu
 */

// Step 3: tạo Controllers
// Tại controllers sẽ tạo ra nhiều function,
// mong muốn quản lý các function = objects
import { responseSuccess } from "../common/helpers/function.helper.js";
import demoService from "../services/demo.service.js";

const demoController = {
    // Key check server
    checkServer: (req, res, next) => {
        // Xử lý service:
        const queryData = demoService.checkServer(req); //Bỏ await tại đây vì nó ko cần truy vấn data
        // Xử lý gọi function:
        const response = responseSuccess(queryData, 'Server is OK');
        // Trả kết quả cho front end:
        res.status(response.statusCode).json(response);
    },
    // Key truy vấn
    query: async (req, res, next) => {
        /**
         * Xử lý/gọi Services tại đây
         * Chuyển phần xử lý này qua service(demo.service.js)
         * Step 4 is here
         */
        const queryData = await demoService.query(req); //Nếu ko có await tại đây thì bên demo.service.js sẽ ko nhận được kết quả results. Nó sẽ query luôn nên trả về kq rỗng.


        // Sử dụng các fucntion.helper.js tại đây
        const response = responseSuccess(queryData, "Truy vấn thành công");
        //=> Trả kết quả cho front end:
        res.status(response.statusCode).json(response);
    },
    // Key ad neww
    addNew: async (req, res, next) => {
        //Xử lý service Add New tại đây
        // const addNewData = await demoService.addNew(req);
        // res.status(201).json({
        //     code: "201",
        //     thongBao: "Thêm mới thành công!",
        //     duLieu: addNewData
        // })
    },
    // Key update
    updateData: async (req, res, next) => {
        //Xử lý service update data tại đây
        // const updateData = await demoService.updateData(req);
    },
    // Key delete
    deleteData: async (req, res, next) => {
        // Xử lý service delete data tại đây
        const queryData = await demoService.deleteData(req);
        // Xử lý gọi function:
        const response = responseSuccess(queryData, 'Xóa thành công!');
        // Trả kq ra front end:
        res.status(response.statusCode).json(response);
    },

    // Key Headers
    headers: async (req, res, next) => {
        // Xử lý service headers:
        const queryData = await demoService.headers(req);

        // Xử lý gọi function:
        const response = responseSuccess(queryData, "Nhận data từ Headers");

        // Trả kết quả ra front end:
        res.status(response.statusCode).json(response);
    },
    body: async (req, res, next) => {
        // Xử lý service body
        const queryData = await demoService.body(req);

        // Xử lý gọi function:
        const response = responseSuccess(queryData, "Nhận data từ body");

        // Trả kq ra front end:
        res.status(response.statusCode).json(response);
    },
}


export default demoController;
