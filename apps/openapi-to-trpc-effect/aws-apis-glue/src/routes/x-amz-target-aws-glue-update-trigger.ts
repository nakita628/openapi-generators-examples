import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTriggerRequestSchema, UpdateTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateTriggerRouter = t.router({
  postXAmzTargetAWSGlueUpdateTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
