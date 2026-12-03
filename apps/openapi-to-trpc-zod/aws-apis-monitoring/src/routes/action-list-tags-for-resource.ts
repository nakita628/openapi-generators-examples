import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListTagsForResourceRouter = t.router({
  getActionListTagsForResource: t.procedure
    .input(
      z.object({
        ResourceARN: z.string().min(1).max(1024),
        Action: z.literal('ListTagsForResource'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTagsForResource: t.procedure
    .input(z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
