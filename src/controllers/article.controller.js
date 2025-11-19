import { responseSuccess } from "../common/helpers/function.helper.js";
import articleService from "../services/article.service.js";

const articleController = {
   findAll: async (req, res, next) => {
      const article = await articleService.findAll(req);
      const response = responseSuccess(article, "Truy vấn Article thành công!");
      res.status(response.statusCode).json(response);
   },

   findOne: async (req, res, next) => {
      // console.log("PARAMS:", req.params);
      const article = await articleService.findOne(req);
      const response = responseSuccess(article, "Truy vấn 1 Article.");
      res.status(response.statusCode).json(response);
   },
};

export default articleController;
