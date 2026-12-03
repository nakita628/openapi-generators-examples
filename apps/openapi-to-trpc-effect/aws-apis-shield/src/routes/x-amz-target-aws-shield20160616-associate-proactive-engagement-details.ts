import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateProactiveEngagementDetailsRequestSchema,
  AssociateProactiveEngagementDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateProactiveEngagementDetailsRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetails: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateProactiveEngagementDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateProactiveEngagementDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
