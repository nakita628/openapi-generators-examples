import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDocumentRequestSchema, DeleteDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeleteDocumentRouter = t.router({
  postXAmzTargetAmazonSSMDeleteDocument: t.procedure
    .input(DeleteDocumentRequestSchema)
    .output(DeleteDocumentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
