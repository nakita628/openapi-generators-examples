import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeploymentInstanceInputSchema, GetDeploymentInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentInstance: t.procedure
    .input(GetDeploymentInstanceInputSchema)
    .output(GetDeploymentInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
