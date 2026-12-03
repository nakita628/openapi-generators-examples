import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDeploymentConfigInputSchema,
  CreateDeploymentConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateDeploymentConfigRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateDeploymentConfig: t.procedure
    .input(CreateDeploymentConfigInputSchema)
    .output(CreateDeploymentConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
