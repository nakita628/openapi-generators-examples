import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTableRequestSchema, GetTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTableRouter = t.router({
  postXAmzTargetAWSGlueGetTable: t.procedure
    .input(Schema.toStandardSchemaV1(GetTableRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
