import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeploymentTargetInputSchema, GetDeploymentTargetOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentTargetRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentTarget: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeploymentTargetInputSchema))
    .output(Schema.toStandardSchemaV1(GetDeploymentTargetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
