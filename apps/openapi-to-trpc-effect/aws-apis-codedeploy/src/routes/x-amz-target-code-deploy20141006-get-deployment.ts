import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeploymentInputSchema, GetDeploymentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(GetDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
