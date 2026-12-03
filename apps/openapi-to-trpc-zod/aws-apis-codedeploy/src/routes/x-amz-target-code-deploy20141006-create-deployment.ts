import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDeploymentInputSchema, CreateDeploymentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateDeployment: t.procedure
    .input(CreateDeploymentInputSchema)
    .output(CreateDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
