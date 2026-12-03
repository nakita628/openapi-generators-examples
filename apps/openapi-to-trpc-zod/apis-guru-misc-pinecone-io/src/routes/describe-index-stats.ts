import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeIndexStatsRequestSchema, DescribeIndexStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeIndexStatsRouter = t.router({
  postDescribeIndexStats: t.procedure
    .input(DescribeIndexStatsRequestSchema)
    .output(DescribeIndexStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
