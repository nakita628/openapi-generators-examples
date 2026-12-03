import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartTargetedSentimentDetectionJobRequestSchema,
  StartTargetedSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartTargetedSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartTargetedSentimentDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartTargetedSentimentDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTargetedSentimentDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
