import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDeploymentConfigInputSchema,
  CreateDeploymentConfigOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateDeploymentConfigRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateDeploymentConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentConfigInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDeploymentConfigOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
