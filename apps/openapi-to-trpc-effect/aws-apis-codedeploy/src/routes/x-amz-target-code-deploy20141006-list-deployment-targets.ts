import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDeploymentTargetsInputSchema, ListDeploymentTargetsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentTargetsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentTargets: t.procedure
    .input(Schema.toStandardSchemaV1(ListDeploymentTargetsInputSchema))
    .output(Schema.toStandardSchemaV1(ListDeploymentTargetsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
