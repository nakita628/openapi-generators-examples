import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTableVersionRequestSchema, DeleteTableVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteTableVersionRouter = t.router({
  postXAmzTargetAWSGlueDeleteTableVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTableVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTableVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
