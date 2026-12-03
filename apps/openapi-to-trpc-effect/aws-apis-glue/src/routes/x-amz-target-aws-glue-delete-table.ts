import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTableRequestSchema, DeleteTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteTableRouter = t.router({
  postXAmzTargetAWSGlueDeleteTable: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTableRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
