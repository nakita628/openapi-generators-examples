import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopDeploymentInputSchema, StopDeploymentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006StopDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006StopDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(StopDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(StopDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
