import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceMessageSchema, ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ListTagsForResourceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ListTagsForResource: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsForResourceMessageSchema))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
