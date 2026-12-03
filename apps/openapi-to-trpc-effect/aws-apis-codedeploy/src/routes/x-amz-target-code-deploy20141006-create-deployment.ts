import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDeploymentInputSchema, CreateDeploymentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateDeploymentRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
