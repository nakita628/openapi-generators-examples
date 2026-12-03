import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSessionRequestSchema, DeleteSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSessionRouter = t.router({
  postXAmzTargetAWSGlueDeleteSession: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
