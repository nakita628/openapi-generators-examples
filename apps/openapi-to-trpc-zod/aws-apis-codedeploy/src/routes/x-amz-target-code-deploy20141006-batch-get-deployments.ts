import { initTRPC, TRPCError } from '@trpc/server'
import { BatchGetDeploymentsInputSchema, BatchGetDeploymentsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeployments: t.procedure
    .input(BatchGetDeploymentsInputSchema)
    .output(BatchGetDeploymentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
