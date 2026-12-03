import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getSessionInfoRouter = t.router({
  getGetSessionInfo: t.procedure
    .input(z.object({ sessionID: z.string().exactOptional() }))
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
                authorID: z.string().exactOptional(),
                groupID: z.string().exactOptional(),
                id: z.string().exactOptional(),
                validUntil: z.int().exactOptional(),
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
  postGetSessionInfo: t.procedure
    .input(z.object({ sessionID: z.string().exactOptional() }))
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
                authorID: z.string().exactOptional(),
                groupID: z.string().exactOptional(),
                id: z.string().exactOptional(),
                validUntil: z.int().exactOptional(),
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
