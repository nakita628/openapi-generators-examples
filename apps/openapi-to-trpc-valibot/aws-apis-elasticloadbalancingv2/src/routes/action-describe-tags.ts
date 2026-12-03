import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      v.object({
        ResourceArns: v.array(ResourceArnSchema),
        Action: v.literal('DescribeTags'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
