import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceAddTagsToResourceRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceAddTagsToResource: t.procedure
    .input(Schema.toStandardSchemaV1(AddTagsToResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AddTagsToResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
