import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTriggerRequestSchema, GetTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTriggerRouter = t.router({
  postXAmzTargetAWSGlueGetTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(GetTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
