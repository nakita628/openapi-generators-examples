import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202AddTagsToStreamRouter = t.router({
  postXAmzTargetKinesis20131202AddTagsToStream: t.procedure
    .input(AddTagsToStreamInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
