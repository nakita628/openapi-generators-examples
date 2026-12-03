import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTagsInputSchema, DeleteTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteTagsRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteTags: t.procedure
    .input(DeleteTagsInputSchema)
    .output(DeleteTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
