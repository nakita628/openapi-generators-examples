import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeploymentConfigInputSchema, GetDeploymentConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentConfigRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentConfig: t.procedure
    .input(GetDeploymentConfigInputSchema)
    .output(GetDeploymentConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
