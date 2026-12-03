import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetClassifierRequestSchema, GetClassifierResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetClassifierRouter = t.router({
  postXAmzTargetAWSGlueGetClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(GetClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(GetClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
