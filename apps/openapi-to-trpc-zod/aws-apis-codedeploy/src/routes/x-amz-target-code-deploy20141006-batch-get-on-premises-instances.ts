import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetOnPremisesInstancesInputSchema,
  BatchGetOnPremisesInstancesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstances: t.procedure
    .input(BatchGetOnPremisesInstancesInputSchema)
    .output(BatchGetOnPremisesInstancesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
