import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateVariableRequestSchema, CreateVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateVariable: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVariableRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVariableResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
