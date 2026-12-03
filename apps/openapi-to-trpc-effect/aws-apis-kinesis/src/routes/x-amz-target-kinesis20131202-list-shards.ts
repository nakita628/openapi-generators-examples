import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListShardsInputSchema, ListShardsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListShardsRouter = t.router({
  postXAmzTargetKinesis20131202ListShards: t.procedure
    .input(Schema.toStandardSchemaV1(ListShardsInputSchema))
    .output(Schema.toStandardSchemaV1(ListShardsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
