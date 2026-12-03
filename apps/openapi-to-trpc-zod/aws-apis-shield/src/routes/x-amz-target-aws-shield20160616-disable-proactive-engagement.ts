import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisableProactiveEngagementRequestSchema,
  DisableProactiveEngagementResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisableProactiveEngagementRouter = t.router({
  postXAmzTargetAWSShield20160616DisableProactiveEngagement: t.procedure
    .input(DisableProactiveEngagementRequestSchema)
    .output(DisableProactiveEngagementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
