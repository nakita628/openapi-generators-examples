import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveTagsInputSchema, RemoveTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveTagsRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveTags: t.procedure
    .input(RemoveTagsInputSchema)
    .output(RemoveTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
