import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDeploymentConfigInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006DeleteDeploymentConfigRouter = t.router({
  postXAmzTargetCodeDeploy20141006DeleteDeploymentConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeploymentConfigInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
