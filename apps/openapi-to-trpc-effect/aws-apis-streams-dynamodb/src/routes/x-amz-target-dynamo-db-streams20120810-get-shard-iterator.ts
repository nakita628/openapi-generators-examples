import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetShardIteratorInputSchema, GetShardIteratorOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810GetShardIteratorRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810GetShardIterator: t.procedure
    .input(Schema.toStandardSchemaV1(GetShardIteratorInputSchema))
    .output(Schema.toStandardSchemaV1(GetShardIteratorOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
