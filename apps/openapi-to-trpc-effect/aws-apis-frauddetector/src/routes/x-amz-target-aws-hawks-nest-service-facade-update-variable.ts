import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateVariableRequestSchema, UpdateVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateVariable: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVariableRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateVariableResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
