import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetDeploymentInstancesInputSchema,
  BatchGetDeploymentInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstances: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDeploymentInstancesInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDeploymentInstancesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
