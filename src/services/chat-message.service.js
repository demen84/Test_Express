import { buildQuery } from "../common/helpers/build-query.helper.js";
import prisma from "../common/prisma/connect.prisma.js";

export const chatMessageService = {
   create: async function (req) {
      return `This action create`;
   },

   findAll: async function (req) {
      const { page, pageSize, filters, skip } = buildQuery(req.query);

      const chatMessagePromise = prisma.chatmessages.findMany({
         where: filters,
         skip: skip, // skip qua index bao nhiêu phần tử
         take: pageSize, // số phần tử cần lấy
         orderBy: {
            createdAt: "desc",
         },
      });

      const totalItemPromise = prisma.chatmessages.count({ where: filters });

      // Truy vấn xuống db nên phải dùng await
      const [chatMessage, totalItem] = await Promise.all([
         chatMessagePromise,
         totalItemPromise,
      ]); // vì article & totalItem chạy độc lập, nên ta cho nó chạy song song, bằng cách bỏ vào Promise.all() này. Ở trên ta bỏ await

      const totalPage = Math.ceil(totalItem / pageSize);

      return {
         page: page,
         pageSize: pageSize,
         totalItem: totalItem, // SL bài viết
         totalPage: totalPage, // SL trang
         items: chatMessage || [],
      };
   },

   findOne: async function (req) {
      return `This action returns a id: ${req.params.id} chatMessage`;
   },

   update: async function (req) {
      return `This action updates a id: ${req.params.id} chatMessage`;
   },

   remove: async function (req) {
      return `This action removes a id: ${req.params.id} chatMessage`;
   },
};
