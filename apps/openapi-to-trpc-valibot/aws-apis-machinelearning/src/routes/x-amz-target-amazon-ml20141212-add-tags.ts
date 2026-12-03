import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsInputSchema, AddTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212AddTagsRouter = t.router({
  postXAmzTargetAmazonML20141212AddTags: t.procedure
    .input(AddTagsInputSchema)
    .output(AddTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
