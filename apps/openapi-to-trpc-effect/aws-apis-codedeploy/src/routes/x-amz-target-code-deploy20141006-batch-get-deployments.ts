import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetDeploymentsInputSchema, BatchGetDeploymentsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDeploymentsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDeploymentsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
