import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const createSessionRouter = t.router({
  getCreateSession: t.procedure
    .input(
      z.object({
        groupID: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        validUntil: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateSession: t.procedure
    .input(
      z.object({
        groupID: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        validUntil: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ sessionID: z.string().exactOptional() }).exactOptional(),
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
