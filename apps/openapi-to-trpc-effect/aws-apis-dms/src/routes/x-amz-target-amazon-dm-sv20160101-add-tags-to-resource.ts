import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddTagsToResourceMessageSchema, AddTagsToResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101AddTagsToResourceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101AddTagsToResource: t.procedure
    .input(Schema.toStandardSchemaV1(AddTagsToResourceMessageSchema))
    .output(Schema.toStandardSchemaV1(AddTagsToResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
