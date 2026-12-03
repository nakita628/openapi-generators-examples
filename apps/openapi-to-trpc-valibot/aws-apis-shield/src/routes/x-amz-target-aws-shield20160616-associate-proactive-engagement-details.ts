import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateProactiveEngagementDetailsRequestSchema,
  AssociateProactiveEngagementDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetails: t.procedure
    .input(AssociateProactiveEngagementDetailsRequestSchema)
    .output(AssociateProactiveEngagementDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
