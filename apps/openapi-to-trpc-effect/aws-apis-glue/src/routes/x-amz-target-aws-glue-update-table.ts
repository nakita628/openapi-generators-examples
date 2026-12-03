import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTableRequestSchema, UpdateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateTableRouter = t.router({
  postXAmzTargetAWSGlueUpdateTable: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTableRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
