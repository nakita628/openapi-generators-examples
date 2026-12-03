import { initTRPC, TRPCError } from '@trpc/server'
import { AddInstanceGroupsInputSchema, AddInstanceGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddInstanceGroupsRouter = t.router({
  postXAmzTargetElasticMapReduceAddInstanceGroups: t.procedure
    .input(AddInstanceGroupsInputSchema)
    .output(AddInstanceGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
