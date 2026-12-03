import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMAddTagsToResourceRouter = t.router({
  postXAmzTargetAmazonSSMAddTagsToResource: t.procedure
    .input(Schema.toStandardSchemaV1(AddTagsToResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AddTagsToResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
