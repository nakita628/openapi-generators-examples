import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDeploymentConfigsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentConfigsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListDeploymentConfigsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
