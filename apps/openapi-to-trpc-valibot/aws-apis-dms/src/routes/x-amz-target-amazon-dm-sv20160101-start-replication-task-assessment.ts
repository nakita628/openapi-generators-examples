import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartReplicationTaskAssessmentMessageSchema,
  StartReplicationTaskAssessmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessment: t.procedure
    .input(StartReplicationTaskAssessmentMessageSchema)
    .output(StartReplicationTaskAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
