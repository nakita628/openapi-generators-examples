import { initTRPC, TRPCError } from '@trpc/server'
import { GetShardIteratorInputSchema, GetShardIteratorOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810GetShardIteratorRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810GetShardIterator: t.procedure
    .input(GetShardIteratorInputSchema)
    .output(GetShardIteratorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
