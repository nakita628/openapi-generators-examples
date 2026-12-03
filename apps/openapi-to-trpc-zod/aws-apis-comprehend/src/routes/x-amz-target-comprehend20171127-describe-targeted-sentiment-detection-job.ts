import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTargetedSentimentDetectionJobRequestSchema,
  DescribeTargetedSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeTargetedSentimentDetectionJob: t.procedure
    .input(DescribeTargetedSentimentDetectionJobRequestSchema)
    .output(DescribeTargetedSentimentDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
