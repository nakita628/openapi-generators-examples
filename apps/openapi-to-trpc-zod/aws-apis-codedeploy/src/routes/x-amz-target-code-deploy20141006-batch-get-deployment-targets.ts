import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetDeploymentTargetsInputSchema,
  BatchGetDeploymentTargetsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargets: t.procedure
    .input(BatchGetDeploymentTargetsInputSchema)
    .output(BatchGetDeploymentTargetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
