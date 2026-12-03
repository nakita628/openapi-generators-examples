import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddTagsRouter = t.router({
  postXAmzTargetElasticMapReduceAddTags: t.procedure
    .input(AddTagsInputSchema)
    .output(AddTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
