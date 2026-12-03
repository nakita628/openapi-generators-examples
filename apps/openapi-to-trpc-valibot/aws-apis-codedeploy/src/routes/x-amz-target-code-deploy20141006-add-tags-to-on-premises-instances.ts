import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToOnPremisesInstancesInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstancesRouter = t.router({
  postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstances: t.procedure
    .input(AddTagsToOnPremisesInstancesInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
