import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourcesInputSchema, TagResourcesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126TagResourcesRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126TagResources: t.procedure
    .input(TagResourcesInputSchema)
    .output(TagResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
