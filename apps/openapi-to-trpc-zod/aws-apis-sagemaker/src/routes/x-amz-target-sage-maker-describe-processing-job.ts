import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProcessingJobRequestSchema,
  DescribeProcessingJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeProcessingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeProcessingJob: t.procedure
    .input(DescribeProcessingJobRequestSchema)
    .output(DescribeProcessingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
