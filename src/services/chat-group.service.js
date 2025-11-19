import { buildQuery } from "../common/helpers/build-query.helper.js";
import prisma from "../common/prisma/connect.prisma.js";

export const chatGroupService = {
   create: async function (req) {
      return `This action create`;
   },

   findAll: async function (req) {
      const { page, pageSize, filters, skip } = buildQuery(req.query);
      const isOne = req.query.isOne;

      console.log({ isOne: isOne });

      const chatGroupPromise = prisma.chatgroups.findMany({
         where: {
            ...filters,
            name: isOne === "true" ? null : { not: null },
         },
         skip: skip, // skip qua index bao nhiêu phần tử
         take: pageSize, // số phần tử cần lấy,
         include: {
            chatgroupmembers: {
               include: { users: true },
            },
         },
         orderBy: {
            createdAt: "desc",
         },
      });

      const totalItemPromise = prisma.chatgroups.count({ where: filters });

      // Truy vấn xuống db nên phải dùng await
      const [chatGroup, totalItem] = await Promise.all([
         chatGroupPromise,
         totalItemPromise,
      ]); // vì article & totalItem chạy độc lập, nên ta cho nó chạy song song, bằng cách bỏ vào Promise.all() này. Ở trên ta bỏ await

      const totalPage = Math.ceil(totalItem / pageSize);

      return {
         page: page,
         pageSize: pageSize,
         totalItem: totalItem, // SL bài viết
         totalPage: totalPage, // SL trang
         items: chatGroup || [],
      };
   },

   findOne: async function (req) {
      return `This action returns a id: ${req.params.id} chatGroup`;
   },

   update: async function (req) {
      return `This action updates a id: ${req.params.id} chatGroup`;
   },

   remove: async function (req) {
      return `This action removes a id: ${req.params.id} chatGroup`;
   },
};
