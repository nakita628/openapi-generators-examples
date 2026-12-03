import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MergeShardsInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202MergeShardsRouter = t.router({
  postXAmzTargetKinesis20131202MergeShards: t.procedure
    .input(Schema.toStandardSchemaV1(MergeShardsInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
