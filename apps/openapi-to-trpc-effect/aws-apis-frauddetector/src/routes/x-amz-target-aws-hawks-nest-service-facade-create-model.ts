import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateModelRequestSchema, CreateModelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateModelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
