import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeploymentConfigInputSchema, GetDeploymentConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentConfigRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeploymentConfigInputSchema))
    .output(Schema.toStandardSchemaV1(GetDeploymentConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
