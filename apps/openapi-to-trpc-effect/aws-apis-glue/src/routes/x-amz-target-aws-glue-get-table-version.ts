import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTableVersionRequestSchema, GetTableVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTableVersionRouter = t.router({
  postXAmzTargetAWSGlueGetTableVersion: t.procedure
    .input(Schema.toStandardSchemaV1(GetTableVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTableVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
