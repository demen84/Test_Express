import { buildSchema } from "graphql";

/**
 * Int: Số nguyên
 * Float: Số thực
 * String: chuỗi
 * Boolean: true/false
 * ID: định danh duy nhất, dùng cho cột id
 * (Dấu chấm than !): field không được phép null
 * [type]: danh sách
 */

// Construct a schema, using GraphQL schema language
export const schema = buildSchema(/* GraphQL */ `
   type Articles {
      id: ID
      title: String
      content: String
      imageUrl: String
      views: Int
      userId: Int
      deletedBy: Int
      isDeleted: Boolean
      deletedAt: String
      createdAt: String
      updatedAt: String
   }

   type PaginationArticle {
      page: Int
      pageSize: Int
      totalPage: Int
      items: [Articles]
   }

   type Users {
      id: ID
      email: String
      fullName: String
      avatar: String
      password: String
      facebookId: String
      googleId: String
      roleId: Int
      deletedBy: Int
      isDeleted: Boolean
      deletedAt: String
      createdAt: String
      updatedAt: String
   }

   type LoginResponse {
      accessToken: String
      refreshToken: String
   }

   # Type đặc biệt
   type Query {
      hello: String
      getArticleList(page: Int, pageSize: Int): PaginationArticle
      getUserList: [Users]
   }
   # Type đặc biệt: Mutation dùng để thao tác vào db thực hiện việc gì đó
   type Mutation {
      login(email: String, password: String): LoginResponse
   }
`);
