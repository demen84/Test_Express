import express from "express";
import cors from "cors";
import passport from "passport";
// Router & helpers
import rootRouter from "./src/routers/root.router.js";
import { appError } from "./src/common/app-error/app.error.js";
import { initStrategyGoogleOauth20 } from "./src/common/passport/google-oauth20.passport.js";
import { createHandler } from "graphql-http/lib/use/express";
import { schema } from "./src/common/graphql/schema.graphql.js";
import { root } from "./src/common/graphql/root.graphql.js";
import protectGraphQL from "./src/common/middleware/protect-graphql.middleware.js";
import { createServer } from "http";
import { initSocket } from "./src/common/socket/init.socket.js";

const app = express();

// Middleware parse JSON
app.use(express.json());

// Cấu hình CORS
app.use(
   cors({
      origin: [
         "http://localhost:3000",
         "http://localhost:3001",
         "http://localhost:3002",
         "https://google.com",
      ],
      credentials: true,
   })
);

// Passport init
app.use(passport.initialize());
initStrategyGoogleOauth20();

// Xử lý hình ảnh avatar: quy định đường dẫn static
app.use(express.static("public"));

// Graphql: https://www.graphql-js.org/docs/running-an-express-graphql-server/
app.all(
   "/graphql",
   createHandler({
      schema: schema,
      rootValue: root,
      context: async (req) => {
         console.log(req.headers);
         const user = await protectGraphQL(req);
         return { user }; // !Hàm context trả về cái gì thì bên root.graphql.js sẽ nhận đc giá trị ở tham số thứ 2
      },
   })
);

// Router gốc
app.use("/api", rootRouter);

// Middleware xử lý lỗi toàn cục
app.use(appError);

// SOCKET.IO
const httpServer = createServer(app);
initSocket(httpServer);

const port = 3069;
const domain = `http://localhost:${port}`;

// 🚀 Khởi chạy server
const server = httpServer.listen(port, () => {
   console.log(`✅ Server online at ${domain}`);
});

/**
 * 🧠 Xử lý tín hiệu restart/exit để Nodemon hoạt động mượt mà
 * - SIGUSR2: Nodemon gửi khi restart
 * - SIGTERM / SIGINT: Khi dừng thủ công (Ctrl + C)
 */
process.on("SIGTERM", () => {
   console.log("🔴 Server closing due to SIGTERM (Nodemon restart)...");
   server.close(() => {
      console.log("🔁 Restarting server...");
      process.exit(0); // kết thúc tiến trình cũ để Nodemon spawn process mới
   });
});

process.on("SIGINT", () => {
   console.log("🛑 Server stopped (Ctrl + C)");
   server.close(() => process.exit(0));
});

// file package.json:
// "scripts": {
//     "test": "echo \"Error: no test specified\" && exit 1",
//         "start": "node server.js",
//             "dev": "nodemon"
// },
