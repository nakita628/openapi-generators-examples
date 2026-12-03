import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetDeploymentTargetsInputSchema,
  BatchGetDeploymentTargetsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetDeploymentTargetsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargets: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetDeploymentTargetsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetDeploymentTargetsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
