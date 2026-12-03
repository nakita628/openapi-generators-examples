import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeploymentInputSchema, GetDeploymentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeployment: t.procedure
    .input(GetDeploymentInputSchema)
    .output(GetDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
