import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateModelRequestSchema, UpdateModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModel: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateModelRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateModelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
