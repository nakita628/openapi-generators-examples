import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelRequestSchema, DeleteModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteModelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
