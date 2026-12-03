import { initTRPC, TRPCError } from '@trpc/server'
import { StartEngagementRequestSchema, StartEngagementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsStartEngagementRouter = t.router({
  postXAmzTargetSSMContactsStartEngagement: t.procedure
    .input(StartEngagementRequestSchema)
    .output(StartEngagementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
