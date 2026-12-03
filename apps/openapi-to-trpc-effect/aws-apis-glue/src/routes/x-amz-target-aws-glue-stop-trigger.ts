import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopTriggerRequestSchema, StopTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStopTriggerRouter = t.router({
  postXAmzTargetAWSGlueStopTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(StopTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(StopTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
