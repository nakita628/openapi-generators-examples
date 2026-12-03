import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteClassifierRequestSchema, DeleteClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteClassifierRouter = t.router({
  postXAmzTargetAWSGlueDeleteClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
