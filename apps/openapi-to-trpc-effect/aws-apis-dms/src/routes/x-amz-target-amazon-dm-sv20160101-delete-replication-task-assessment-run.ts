import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteReplicationTaskAssessmentRunMessageSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReplicationTaskAssessmentRunMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteReplicationTaskAssessmentRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
