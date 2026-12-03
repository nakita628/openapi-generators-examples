import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelEnvironmentDeploymentInputSchema,
  CancelEnvironmentDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelEnvironmentDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelEnvironmentDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CancelEnvironmentDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(CancelEnvironmentDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
