import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeploymentInstanceInputSchema, GetDeploymentInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetDeploymentInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetDeploymentInstance: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeploymentInstanceInputSchema))
    .output(Schema.toStandardSchemaV1(GetDeploymentInstanceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
