import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListTagsForResourceRouter = t.router({
  getActionListTagsForResource: t.procedure
    .input(
      z.object({
        ResourceName: z.string(),
        Action: z.literal('ListTagsForResource'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTagsForResource: t.procedure
    .input(z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
