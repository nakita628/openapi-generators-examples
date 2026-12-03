import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveTagsFromStreamInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202RemoveTagsFromStreamRouter = t.router({
  postXAmzTargetKinesis20131202RemoveTagsFromStream: t.procedure
    .input(RemoveTagsFromStreamInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
