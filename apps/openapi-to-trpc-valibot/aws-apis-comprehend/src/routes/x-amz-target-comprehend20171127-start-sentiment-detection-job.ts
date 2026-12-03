import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartSentimentDetectionJobRequestSchema,
  StartSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartSentimentDetectionJob: t.procedure
    .input(StartSentimentDetectionJobRequestSchema)
    .output(StartSentimentDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
