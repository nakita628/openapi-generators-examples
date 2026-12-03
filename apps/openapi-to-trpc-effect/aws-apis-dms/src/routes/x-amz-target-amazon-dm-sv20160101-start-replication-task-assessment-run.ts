import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartReplicationTaskAssessmentRunMessageSchema,
  StartReplicationTaskAssessmentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartReplicationTaskAssessmentRunMessageSchema))
    .output(Schema.toStandardSchemaV1(StartReplicationTaskAssessmentRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
