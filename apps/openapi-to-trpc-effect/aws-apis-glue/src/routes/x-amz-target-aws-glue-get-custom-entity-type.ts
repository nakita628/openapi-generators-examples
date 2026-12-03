import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCustomEntityTypeRequestSchema, GetCustomEntityTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCustomEntityTypeRouter = t.router({
  postXAmzTargetAWSGlueGetCustomEntityType: t.procedure
    .input(Schema.toStandardSchemaV1(GetCustomEntityTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCustomEntityTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
