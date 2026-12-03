import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelServiceInstanceDeploymentInputSchema,
  CancelServiceInstanceDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelServiceInstanceDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelServiceInstanceDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CancelServiceInstanceDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(CancelServiceInstanceDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
