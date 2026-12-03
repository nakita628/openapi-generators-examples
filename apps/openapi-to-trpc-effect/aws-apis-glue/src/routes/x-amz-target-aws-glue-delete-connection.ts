import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConnectionRequestSchema, DeleteConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteConnectionRouter = t.router({
  postXAmzTargetAWSGlueDeleteConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
