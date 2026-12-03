import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTagsForResourceRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTagsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
