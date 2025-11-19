import articleService from "../../services/article.service.js";
import { authService } from "../../services/auth.service.js";
import { BadRequestException } from "../helpers/exception.helper.js";
import prisma from "../prisma/connect.prisma.js";

// The root provides a resolver function for each API endpoint
export const root = {
   hello() {
      return "Chào bạn đến với GraphQL!";
   },
   async getArticleList(arg, context) {
      console.log({ context });

      const { user } = context;

      if (!user) {
         throw new BadRequestException("Token không hợp lệ");
      }

      const { page, pageSize } = arg;

      const req = {
         query: { page, pageSize },
      };

      const kq = await articleService.findAll(req);

      // const articles = await prisma.articles.findMany(); //bỏ dòng này vì nó ko xử lý pagination (phân trang)

      // console.log({ arg, kq });

      return kq;
   },
   async getUserList() {
      const users = await prisma.users.findMany();
      //   console.log(users);
      return users;
   },

   async login(arg) {
      console.log(arg);
      const { email, password } = arg;
      const req = {
         body: { email: email, password: password },
      };

      const kq = await authService.login(req);

      console.log(kq);

      return kq;
   },
};
