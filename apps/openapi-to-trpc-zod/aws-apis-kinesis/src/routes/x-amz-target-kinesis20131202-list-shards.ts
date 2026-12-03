import { initTRPC, TRPCError } from '@trpc/server'
import { ListShardsInputSchema, ListShardsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListShardsRouter = t.router({
  postXAmzTargetKinesis20131202ListShards: t.procedure
    .input(ListShardsInputSchema)
    .output(ListShardsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
