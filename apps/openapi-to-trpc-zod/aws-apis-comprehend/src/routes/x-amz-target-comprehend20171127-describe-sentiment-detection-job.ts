import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSentimentDetectionJobRequestSchema,
  DescribeSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeSentimentDetectionJob: t.procedure
    .input(DescribeSentimentDetectionJobRequestSchema)
    .output(DescribeSentimentDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
