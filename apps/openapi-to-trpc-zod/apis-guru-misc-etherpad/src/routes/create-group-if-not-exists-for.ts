import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const createGroupIfNotExistsForRouter = t.router({
  getCreateGroupIfNotExistsFor: t.procedure
    .input(z.object({ groupMapper: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateGroupIfNotExistsFor: t.procedure
    .input(z.object({ groupMapper: z.string().exactOptional() }))
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupID: z.string().exactOptional() }).exactOptional(),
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
