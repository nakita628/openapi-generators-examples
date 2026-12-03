import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetShardIteratorInputSchema, GetShardIteratorOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202GetShardIteratorRouter = t.router({
  postXAmzTargetKinesis20131202GetShardIterator: t.procedure
    .input(Schema.toStandardSchemaV1(GetShardIteratorInputSchema))
    .output(Schema.toStandardSchemaV1(GetShardIteratorOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
