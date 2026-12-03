import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListOnPremisesInstancesInputSchema,
  ListOnPremisesInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListOnPremisesInstances: t.procedure
    .input(ListOnPremisesInstancesInputSchema)
    .output(ListOnPremisesInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
