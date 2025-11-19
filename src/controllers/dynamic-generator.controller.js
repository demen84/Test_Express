import { responseSuccess } from "../common/helpers/function.helper.js";
import { authService } from "../services/auth.service.js";

// Hàm xử lý chung
const handleRequest = async (serviceMethod, req, res, next, message) => {
    try {
        const result = await serviceMethod(req);
        const response = responseSuccess(result, message);
        res.status(response.statusCode).json(response);
    } catch (error) {
        next(error); // Đẩy lỗi cho middleware xử lý
    }
};

// Hàm tạo controller động
const createController = (service, messages) => {
    const controller = {};
    for (const [method, messageFn] of Object.entries(messages)) {
        controller[method] = (req, res, next) =>
            handleRequest(service[method], req, res, next, messageFn(req));
    }
    return controller;
};

// Khai báo controller với message động
export const authController = createController(authService, {
    register: () => `Đăng ký thành công`,
    login: () => `Đăng nhập thành công`,
    getInfo: () => `Lấy thông tin user thành công`,
    create: () => `Create auth successfully`,
    findAll: () => `Get all auth successfully`,
    findOne: (req) => `Get auth ${req.params.id} successfully`,
    update: (req) => `Update auth ${req.params.id} successfully`,
    delete: (req) => `Delete auth ${req.params.id} successfully`
});