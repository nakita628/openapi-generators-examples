import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartTriggerRequestSchema, StartTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartTriggerRouter = t.router({
  postXAmzTargetAWSGlueStartTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(StartTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
