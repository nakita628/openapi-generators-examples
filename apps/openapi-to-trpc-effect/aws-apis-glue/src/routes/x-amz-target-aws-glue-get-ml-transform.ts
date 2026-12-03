import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMLTransformRequestSchema, GetMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTransformRouter = t.router({
  postXAmzTargetAWSGlueGetMLTransform: t.procedure
    .input(Schema.toStandardSchemaV1(GetMLTransformRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMLTransformResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
