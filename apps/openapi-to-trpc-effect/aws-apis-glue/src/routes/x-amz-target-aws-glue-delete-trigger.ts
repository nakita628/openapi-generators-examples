import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTriggerRequestSchema, DeleteTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteTriggerRouter = t.router({
  postXAmzTargetAWSGlueDeleteTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
