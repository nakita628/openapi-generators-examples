import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableProactiveEngagementRequestSchema,
  EnableProactiveEngagementResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616EnableProactiveEngagementRouter = t.router({
  postXAmzTargetAWSShield20160616EnableProactiveEngagement: t.procedure
    .input(Schema.toStandardSchemaV1(EnableProactiveEngagementRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableProactiveEngagementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
