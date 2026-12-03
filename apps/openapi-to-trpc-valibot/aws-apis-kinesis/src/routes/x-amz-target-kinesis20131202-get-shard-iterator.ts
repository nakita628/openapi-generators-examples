import { initTRPC, TRPCError } from '@trpc/server'
import { GetShardIteratorInputSchema, GetShardIteratorOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202GetShardIteratorRouter = t.router({
  postXAmzTargetKinesis20131202GetShardIterator: t.procedure
    .input(GetShardIteratorInputSchema)
    .output(GetShardIteratorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
