import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConnectionRequestSchema, GetConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetConnectionRouter = t.router({
  postXAmzTargetAWSGlueGetConnection: t.procedure
    .input(Schema.toStandardSchemaV1(GetConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
