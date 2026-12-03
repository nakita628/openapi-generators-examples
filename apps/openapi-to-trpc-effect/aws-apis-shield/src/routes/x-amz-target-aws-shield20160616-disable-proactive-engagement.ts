import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableProactiveEngagementRequestSchema,
  DisableProactiveEngagementResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisableProactiveEngagementRouter = t.router({
  postXAmzTargetAWSShield20160616DisableProactiveEngagement: t.procedure
    .input(Schema.toStandardSchemaV1(DisableProactiveEngagementRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableProactiveEngagementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
