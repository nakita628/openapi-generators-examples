import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartReplicationTaskAssessmentMessageSchema,
  StartReplicationTaskAssessmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessment: t.procedure
    .input(Schema.toStandardSchemaV1(StartReplicationTaskAssessmentMessageSchema))
    .output(Schema.toStandardSchemaV1(StartReplicationTaskAssessmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
