import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopTargetedSentimentDetectionJobRequestSchema,
  StopTargetedSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopTargetedSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJob: t.procedure
    .input(StopTargetedSentimentDetectionJobRequestSchema)
    .output(StopTargetedSentimentDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
