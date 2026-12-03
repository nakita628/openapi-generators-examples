import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SplitShardInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202SplitShardRouter = t.router({
  postXAmzTargetKinesis20131202SplitShard: t.procedure
    .input(Schema.toStandardSchemaV1(SplitShardInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
