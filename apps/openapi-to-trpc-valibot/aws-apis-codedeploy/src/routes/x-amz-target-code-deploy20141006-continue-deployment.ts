import { initTRPC, TRPCError } from '@trpc/server'
import { ContinueDeploymentInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ContinueDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006ContinueDeployment: t.procedure
    .input(ContinueDeploymentInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
