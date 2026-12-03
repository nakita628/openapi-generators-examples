import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutExternalModelRequestSchema, PutExternalModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutExternalModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutExternalModel: t.procedure
    .input(Schema.toStandardSchemaV1(PutExternalModelRequestSchema))
    .output(Schema.toStandardSchemaV1(PutExternalModelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
