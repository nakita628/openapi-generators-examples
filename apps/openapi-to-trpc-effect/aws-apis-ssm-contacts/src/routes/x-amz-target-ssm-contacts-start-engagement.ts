import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartEngagementRequestSchema, StartEngagementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsStartEngagementRouter = t.router({
  postXAmzTargetSSMContactsStartEngagement: t.procedure
    .input(Schema.toStandardSchemaV1(StartEngagementRequestSchema))
    .output(Schema.toStandardSchemaV1(StartEngagementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
