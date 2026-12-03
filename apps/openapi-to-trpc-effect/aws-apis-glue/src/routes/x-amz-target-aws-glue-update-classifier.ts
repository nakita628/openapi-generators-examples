import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateClassifierRequestSchema, UpdateClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateClassifierRouter = t.router({
  postXAmzTargetAWSGlueUpdateClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
