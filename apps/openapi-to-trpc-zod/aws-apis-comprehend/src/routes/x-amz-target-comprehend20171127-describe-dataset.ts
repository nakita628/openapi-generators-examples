import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDatasetRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDataset: t.procedure
    .input(DescribeDatasetRequestSchema)
    .output(DescribeDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
