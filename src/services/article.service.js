import { buildQuery } from "../common/helpers/build-query.helper.js";
import prisma from "../common/prisma/connect.prisma.js";

const articleService = {
   findAll: async (req) => {
      const { page, pageSize, filters, skip } = buildQuery(req.query);

      const articlesPromise = prisma.articles.findMany({
         where: filters,
         skip: skip, // skip qua index bao nhiêu phần tử
         take: pageSize, // số phần tử cần lấy
      });

      const totalItemPromise = prisma.articles.count({ where: filters });

      // Truy vấn xuống db nên phải dùng await
      const [articles, totalItem] = await Promise.all([
         articlesPromise,
         totalItemPromise,
      ]); // vì article & totalItem chạy độc lập, nên ta cho nó chạy song song, bằng cách bỏ vào Promise.all() này. Ở trên ta bỏ await

      const totalPage = Math.ceil(totalItem / pageSize);

      return {
         page: page,
         pageSize: pageSize,
         totalItem: totalItem, // SL bài viết
         totalPage: totalPage, // SL trang
         items: articles || [],
      };
   },

   findOne: async (req) => {
      // console.log("SERVICE PARAMS:", req.params);
      // console.trace("TRACE >>> Request findOne", req.params);

      const { id } = req.params;
      // console.log("ID RECEIVED:", id);

      if (!id) throw new Error("Missing id in request params");
      const article = await prisma.articles.findUnique({
         where: { id: Number(id) },
      });
      return article;
   },
};

export default articleService;
