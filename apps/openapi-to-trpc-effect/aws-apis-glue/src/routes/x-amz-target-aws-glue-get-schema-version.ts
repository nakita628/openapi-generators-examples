import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSchemaVersionInputSchema, GetSchemaVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaVersionRouter = t.router({
  postXAmzTargetAWSGlueGetSchemaVersion: t.procedure
    .input(Schema.toStandardSchemaV1(GetSchemaVersionInputSchema))
    .output(Schema.toStandardSchemaV1(GetSchemaVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
