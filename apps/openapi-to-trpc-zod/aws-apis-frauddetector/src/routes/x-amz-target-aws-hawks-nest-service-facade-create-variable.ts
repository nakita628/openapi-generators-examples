import { initTRPC, TRPCError } from '@trpc/server'
import { CreateVariableRequestSchema, CreateVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateVariable: t.procedure
    .input(CreateVariableRequestSchema)
    .output(CreateVariableResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
