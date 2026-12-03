import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeploymentGroupInputSchema, GetDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentGroup: t.procedure
    .input(GetDeploymentGroupInputSchema)
    .output(GetDeploymentGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
