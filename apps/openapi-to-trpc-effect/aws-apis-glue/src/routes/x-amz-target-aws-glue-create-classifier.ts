import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateClassifierRequestSchema, CreateClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateClassifierRouter = t.router({
  postXAmzTargetAWSGlueCreateClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(CreateClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
