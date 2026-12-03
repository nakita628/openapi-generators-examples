import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVariableRequestSchema, DeleteVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteVariable: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVariableRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteVariableResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
