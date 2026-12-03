import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDocumentRequestSchema, UpdateDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateDocumentRouter = t.router({
  postXAmzTargetAmazonSSMUpdateDocument: t.procedure
    .input(UpdateDocumentRequestSchema)
    .output(UpdateDocumentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
