import { Server } from "socket.io";
import tokenService from "../../services/token.service.js";
import prisma from "../prisma/connect.prisma.js";
// import { ROWLOCK } from "sequelize/lib/table-hints";

export const initSocket = (httpServer) => {
   const io = new Server(httpServer);
   // console.log({ io });

   io.on("connection", (socket) => {
      console.log("Connection", socket.id);

      /**
       * Tạo phòng chat
       */
      socket.on("CREATE_ROOM", async (data, cb) => {
         try {
            // console.log("CREATE_ROOM", data);
            const { targetUserIds, accessToken, name } = data;

            // userId là người mún nhắn tin với targetUserIds
            const { userId } = tokenService.verifyAccessToken(accessToken);
            // console.log({ userId });
            // Gom dữ liệu theo dạng Set để Unique (tránh case mình chat với chính mình)
            const userIdSet = new Set([...targetUserIds, userId]);

            // Chuyển data từ Set sang Array
            // => uniqueUserIds là 1 mảng unique
            const uniqueUserIds = Array.from(userIdSet);

            /**
             * !Xử lý với chat 1-1 (chỉ có 2 người)
             */
            if (uniqueUserIds.length === 2) {
               //kiểm tra xem 2 người này đã tồn tại nhóm chat trước đó hay chưa?
               const chatOneGroupExist = await prisma.chatgroups.findFirst({
                  where: {
                     chatgroupmembers: {
                        every: {
                           userId: { in: uniqueUserIds },
                        },
                     },
                  },
               });

               if (!chatOneGroupExist) {
                  // tạo nhóm chat mới
                  await prisma.chatgroups.create({
                     data: {
                        name: null,
                        ownerId: userId, // người đầu tiên nhấn nút nhắn tin
                        //Đồng thời di chuyển vào chatgroupmembers để tạo 2 người chat
                        chatgroupmembers: {
                           createMany: {
                              data: uniqueUserIds.map((userId) => {
                                 return { userId: userId };
                              }),
                           },
                        },
                     },
                  });
               }
               // console.log({ chatOneGroupExist });

               // Nếu code chạy tới đây thì chatOneGroupExist sẽ luôn tồn tại

               const roomName = `chat-${chatOneGroupExist.id}`;
               socket.join(roomName);
               // socket.rooms

               cb({
                  status: "success",
                  message: "ok",
                  data: { chatGroupId: chatOneGroupExist.id },
               });

               return "";
            }

            /**
             * !Xử lý chat nhóm
             * Tạo ra nhiều nhóm cùng thành viên cũng được
             */
            const chatManyGroupExist = await prisma.chatgroupmembers.create({
               data: {
                  name: name,
                  ownerId: userId,
                  chatgroupmembers: {
                     createMany: {
                        data: uniqueUserIds.map((userId) => {
                           return { userId: userId };
                        }),
                     },
                  },
               },
            });

            // Thành công
            cb({
               status: "success",
               message: "ok",
               data: { chatGroupId: chatManyGroupExist.id },
            });
         } catch (error) {
            // Thất bại
            cb({
               status: "error",
               message: error?.message || "Create room failed",
               data: null,
            });
         }
      });

      /**
       * Gửi tin nhắn
       */
      socket.on("SEND_MESSAGE", async (data) => {
         console.log("SEND_MESSAGE", data);
         const { message, accessToken, chatGroupId } = data;

         // userId là người đang gửi tin
         const { userId } = tokenService.verifyAccessToken(accessToken);

         // Gửi tin nhắn về room đã join trước đó:
         const roomName = `chat-${chatGroupId}`;

         const createdAt = new Date().toISOString();

         io.to(roomName).emit("SEND_MESSAGE", {
            messageText: message,
            userIdSender: userId,
            chatGroupId: chatGroupId,
            createdAt: createdAt,
         });

         // Lưu message vào db
         await prisma.chatmessages.create({
            data: {
               messageText: message,
               chatGroupId: chatGroupId,
               userIdSender: userId,
               createdAt: createdAt,
            },
         });
      });

      /**
       * JOIN ROOM
       */
      socket.on("JOIN_ROOM", async (data, cb) => {
         try {
            console.log("JOIN_ROOM", data);
            const { chatGroupId, accessToken } = data;

            // userId là người đang gửi tin nhắn
            const { userId } = tokenService.verifyAccessToken(accessToken);

            const chatGroupExist = await prisma.chatgroups.findFirst({
               where: {
                  id: chatGroupId,
                  chatgroupmembers: {
                     some: { userId: userId },
                  },
               },
            });

            if (!chatGroupExist) {
               throw new Error(`User ${userId} không có trong nhóm chat`);
            } else {
               const roomName = `chat-${chatGroupExist.id}`;
               socket.join(roomName);

               // Kết thúc
               cb({
                  status: "success",
                  message: "Join Room thành công",
                  data: { chatGroupId: chatGroupExist.id },
               });
            }
         } catch (error) {
            // Thất bại
            cb({
               status: "error",
               message: error?.message || "Join room failed",
               data: null,
            });
         }
      });
   });
};
