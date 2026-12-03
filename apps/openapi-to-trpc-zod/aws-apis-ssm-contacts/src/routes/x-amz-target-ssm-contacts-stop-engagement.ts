import { initTRPC, TRPCError } from '@trpc/server'
import { StopEngagementRequestSchema, StopEngagementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsStopEngagementRouter = t.router({
  postXAmzTargetSSMContactsStopEngagement: t.procedure
    .input(StopEngagementRequestSchema)
    .output(StopEngagementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
