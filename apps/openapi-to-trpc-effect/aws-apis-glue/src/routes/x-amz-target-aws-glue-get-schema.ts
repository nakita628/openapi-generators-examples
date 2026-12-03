import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSchemaInputSchema, GetSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaRouter = t.router({
  postXAmzTargetAWSGlueGetSchema: t.procedure
    .input(Schema.toStandardSchemaV1(GetSchemaInputSchema))
    .output(Schema.toStandardSchemaV1(GetSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
