import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopSentimentDetectionJobRequestSchema,
  StopSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopSentimentDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopSentimentDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopSentimentDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
