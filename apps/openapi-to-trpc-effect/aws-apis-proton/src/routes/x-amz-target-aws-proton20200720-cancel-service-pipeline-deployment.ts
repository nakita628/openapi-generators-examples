import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelServicePipelineDeploymentInputSchema,
  CancelServicePipelineDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelServicePipelineDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelServicePipelineDeployment: t.procedure
    .input(Schema.toStandardSchemaV1(CancelServicePipelineDeploymentInputSchema))
    .output(Schema.toStandardSchemaV1(CancelServicePipelineDeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
