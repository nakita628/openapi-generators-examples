import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDeploymentGroupInputSchema, UpdateDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006UpdateDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006UpdateDeploymentGroup: t.procedure
    .input(UpdateDeploymentGroupInputSchema)
    .output(UpdateDeploymentGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
