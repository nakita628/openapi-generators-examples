import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForStreamInputSchema, ListTagsForStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202ListTagsForStreamRouter = t.router({
  postXAmzTargetKinesis20131202ListTagsForStream: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForStreamInputSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForStreamOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
