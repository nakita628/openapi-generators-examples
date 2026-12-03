import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelServiceInstanceDeploymentInputSchema,
  CancelServiceInstanceDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelServiceInstanceDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelServiceInstanceDeployment: t.procedure
    .input(CancelServiceInstanceDeploymentInputSchema)
    .output(CancelServiceInstanceDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
