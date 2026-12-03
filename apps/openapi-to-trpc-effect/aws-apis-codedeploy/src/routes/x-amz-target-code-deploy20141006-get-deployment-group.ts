import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeploymentGroupInputSchema, GetDeploymentGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentGroupRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeploymentGroupInputSchema))
    .output(Schema.toStandardSchemaV1(GetDeploymentGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
