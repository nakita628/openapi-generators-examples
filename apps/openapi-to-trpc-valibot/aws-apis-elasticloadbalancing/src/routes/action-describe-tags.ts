import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessPointNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      v.object({
        LoadBalancerNames: v.pipe(v.array(AccessPointNameSchema), v.minLength(1), v.maxLength(20)),
        Action: v.literal('DescribeTags'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2012-06-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
