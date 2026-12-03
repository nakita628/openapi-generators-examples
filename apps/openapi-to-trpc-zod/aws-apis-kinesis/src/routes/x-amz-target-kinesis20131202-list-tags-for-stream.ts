import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForStreamInputSchema, ListTagsForStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListTagsForStreamRouter = t.router({
  postXAmzTargetKinesis20131202ListTagsForStream: t.procedure
    .input(ListTagsForStreamInputSchema)
    .output(ListTagsForStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
