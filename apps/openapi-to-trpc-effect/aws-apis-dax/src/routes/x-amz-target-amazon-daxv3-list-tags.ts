import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsRequestSchema, ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3ListTagsRouter = t.router({
  postXAmzTargetAmazonDAXV3ListTags: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
