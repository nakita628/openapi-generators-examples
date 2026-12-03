import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelComponentDeploymentInputSchema,
  CancelComponentDeploymentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CancelComponentDeploymentRouter = t.router({
  postXAmzTargetAwsProton20200720CancelComponentDeployment: t.procedure
    .input(CancelComponentDeploymentInputSchema)
    .output(CancelComponentDeploymentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
