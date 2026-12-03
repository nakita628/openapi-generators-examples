import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTriggerRequestSchema, CreateTriggerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateTriggerRouter = t.router({
  postXAmzTargetAWSGlueCreateTrigger: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTriggerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
