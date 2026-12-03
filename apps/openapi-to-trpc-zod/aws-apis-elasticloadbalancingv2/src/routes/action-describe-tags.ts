import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTagsRouter = t.router({
  getActionDescribeTags: t.procedure
    .input(
      z.object({
        ResourceArns: z.array(ResourceArnSchema),
        Action: z.literal('DescribeTags'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTags: t.procedure
    .input(z.object({ Action: z.literal('DescribeTags'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
