import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateVariableRequestSchema, UpdateVariableResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateVariableRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateVariable: t.procedure
    .input(UpdateVariableRequestSchema)
    .output(UpdateVariableResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
