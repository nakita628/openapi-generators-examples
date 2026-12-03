import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopEngagementRequestSchema, StopEngagementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsStopEngagementRouter = t.router({
  postXAmzTargetSSMContactsStopEngagement: t.procedure
    .input(Schema.toStandardSchemaV1(StopEngagementRequestSchema))
    .output(Schema.toStandardSchemaV1(StopEngagementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
