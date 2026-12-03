import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMLTransformRequestSchema, DeleteMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteMLTransformRouter = t.router({
  postXAmzTargetAWSGlueDeleteMLTransform: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMLTransformRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteMLTransformResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
