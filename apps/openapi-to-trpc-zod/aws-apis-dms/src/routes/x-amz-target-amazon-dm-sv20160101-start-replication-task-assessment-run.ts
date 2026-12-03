import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartReplicationTaskAssessmentRunMessageSchema,
  StartReplicationTaskAssessmentRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun: t.procedure
    .input(StartReplicationTaskAssessmentRunMessageSchema)
    .output(StartReplicationTaskAssessmentRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
