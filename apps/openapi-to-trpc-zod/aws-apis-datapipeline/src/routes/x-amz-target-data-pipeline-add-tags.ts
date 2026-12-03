import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineAddTagsRouter = t.router({
  postXAmzTargetDataPipelineAddTags: t.procedure
    .input(AddTagsInputSchema)
    .output(AddTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
