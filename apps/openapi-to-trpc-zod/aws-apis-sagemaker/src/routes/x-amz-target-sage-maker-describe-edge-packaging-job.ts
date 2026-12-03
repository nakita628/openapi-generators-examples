import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEdgePackagingJobRequestSchema,
  DescribeEdgePackagingJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeEdgePackagingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeEdgePackagingJob: t.procedure
    .input(DescribeEdgePackagingJobRequestSchema)
    .output(DescribeEdgePackagingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
