import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDeploymentGroupInputSchema, UpdateDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006UpdateDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006UpdateDeploymentGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDeploymentGroupInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateDeploymentGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
