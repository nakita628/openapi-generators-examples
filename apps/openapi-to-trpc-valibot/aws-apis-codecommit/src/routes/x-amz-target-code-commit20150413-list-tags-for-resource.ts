import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListTagsForResourceRouter = t.router({
  postXAmzTargetCodeCommit20150413ListTagsForResource: t.procedure
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
