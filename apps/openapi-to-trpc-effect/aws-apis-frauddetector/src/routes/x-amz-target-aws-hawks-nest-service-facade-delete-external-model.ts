import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteExternalModelRequestSchema, DeleteExternalModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteExternalModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteExternalModel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteExternalModelRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteExternalModelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
