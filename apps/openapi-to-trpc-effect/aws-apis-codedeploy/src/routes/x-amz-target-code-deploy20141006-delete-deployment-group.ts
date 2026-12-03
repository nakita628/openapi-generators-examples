import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDeploymentGroupInputSchema, DeleteDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteDeploymentGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeploymentGroupInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteDeploymentGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
