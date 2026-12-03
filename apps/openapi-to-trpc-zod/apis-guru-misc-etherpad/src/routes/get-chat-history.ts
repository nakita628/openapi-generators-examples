import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getChatHistoryRouter = t.router({
  getGetChatHistory: t.procedure
    .input(
      z.object({
        padID: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            messages: z
              .array(
                z.object({
                  text: z.string().exactOptional(),
                  time: z.int().exactOptional(),
                  userId: z.string().exactOptional(),
                  userName: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetChatHistory: t.procedure
    .input(
      z.object({
        padID: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            messages: z
              .array(
                z.object({
                  text: z.string().exactOptional(),
                  time: z.int().exactOptional(),
                  userId: z.string().exactOptional(),
                  userName: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
