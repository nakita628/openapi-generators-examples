import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMAddTagsToResourceRouter = t.router({
  postXAmzTargetAmazonSSMAddTagsToResource: t.procedure
    .input(AddTagsToResourceRequestSchema)
    .output(AddTagsToResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
