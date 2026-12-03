import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelServicePipelineDeploymentInputSchema,
  CancelServicePipelineDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelServicePipelineDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelServicePipelineDeployment: t.procedure
    .input(CancelServicePipelineDeploymentInputSchema)
    .output(CancelServicePipelineDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
