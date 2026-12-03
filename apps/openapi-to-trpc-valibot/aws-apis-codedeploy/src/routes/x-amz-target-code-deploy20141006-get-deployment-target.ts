import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeploymentTargetInputSchema, GetDeploymentTargetOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentTargetRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentTarget: t.procedure
    .input(GetDeploymentTargetInputSchema)
    .output(GetDeploymentTargetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
