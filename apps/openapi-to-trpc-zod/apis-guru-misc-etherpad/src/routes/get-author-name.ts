import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getAuthorNameRouter = t.router({
  getGetAuthorName: t.procedure
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            info: z
              .object({
                colorId: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                timestamp: z.int().exactOptional(),
              })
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
  postGetAuthorName: t.procedure
    .input(z.object({ authorID: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({
            info: z
              .object({
                colorId: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                timestamp: z.int().exactOptional(),
              })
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
