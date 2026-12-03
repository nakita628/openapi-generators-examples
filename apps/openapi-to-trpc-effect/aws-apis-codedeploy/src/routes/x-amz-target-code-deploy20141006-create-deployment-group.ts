import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDeploymentGroupInputSchema, CreateDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateDeploymentGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentGroupInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDeploymentGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
