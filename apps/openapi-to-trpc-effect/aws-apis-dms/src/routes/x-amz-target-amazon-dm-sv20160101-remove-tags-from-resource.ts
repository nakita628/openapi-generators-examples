import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveTagsFromResourceMessageSchema,
  RemoveTagsFromResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RemoveTagsFromResourceRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RemoveTagsFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromResourceMessageSchema))
    .output(Schema.toStandardSchemaV1(RemoveTagsFromResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
