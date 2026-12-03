import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelReplicationTaskAssessmentRunMessageSchema,
  CancelReplicationTaskAssessmentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRun: t.procedure
    .input(Schema.toStandardSchemaV1(CancelReplicationTaskAssessmentRunMessageSchema))
    .output(Schema.toStandardSchemaV1(CancelReplicationTaskAssessmentRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
