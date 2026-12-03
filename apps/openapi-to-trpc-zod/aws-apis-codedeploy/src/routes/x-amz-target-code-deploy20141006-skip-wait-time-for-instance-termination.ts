import { initTRPC, TRPCError } from '@trpc/server'
import { SkipWaitTimeForInstanceTerminationInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationRouter = t.router({
  postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination: t.procedure
    .input(SkipWaitTimeForInstanceTerminationInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
