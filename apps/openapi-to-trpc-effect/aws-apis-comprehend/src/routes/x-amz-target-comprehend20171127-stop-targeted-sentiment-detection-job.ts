import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopTargetedSentimentDetectionJobRequestSchema,
  StopTargetedSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopTargetedSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopTargetedSentimentDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopTargetedSentimentDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
