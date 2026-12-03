import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listAllGroupsRouter = t.router({
  getListAllGroups: t.procedure
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListAllGroups: t.procedure
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({ groupIDs: z.array(z.string()).exactOptional() }).exactOptional(),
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
