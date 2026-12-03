import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateMLTransformRequestSchema, CreateMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateMLTransformRouter = t.router({
  postXAmzTargetAWSGlueCreateMLTransform: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMLTransformRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMLTransformResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
