import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartSentimentDetectionJobRequestSchema,
  StartSentimentDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartSentimentDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartSentimentDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartSentimentDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSentimentDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
