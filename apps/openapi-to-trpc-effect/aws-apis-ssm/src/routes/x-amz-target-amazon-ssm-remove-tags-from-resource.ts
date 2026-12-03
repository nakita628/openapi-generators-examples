import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRemoveTagsFromResourceRouter = t.router({
  postXAmzTargetAmazonSSMRemoveTagsFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveTagsFromResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
