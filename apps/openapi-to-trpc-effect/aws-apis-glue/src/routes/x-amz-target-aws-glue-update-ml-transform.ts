import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateMLTransformRequestSchema, UpdateMLTransformResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateMLTransformRouter = t.router({
  postXAmzTargetAWSGlueUpdateMLTransform: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMLTransformRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMLTransformResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
