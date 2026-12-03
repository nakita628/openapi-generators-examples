import { initTRPC, TRPCError } from '@trpc/server'
import { StartDeploymentRequestSchema, StartDeploymentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerStartDeploymentRouter = t.router({
  postXAmzTargetAppRunnerStartDeployment: t.procedure
    .input(StartDeploymentRequestSchema)
    .output(StartDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
