import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessPointNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      z.object({
        LoadBalancerNames: z.array(AccessPointNameSchema).min(1).max(20),
        Action: z.literal('DescribeTags'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(z.object({ Action: z.literal('DescribeTags'), Version: z.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
