import { initTRPC, TRPCError } from '@trpc/server'
import { GetDocumentRequestSchema, GetDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetDocumentRouter = t.router({
  postXAmzTargetAmazonSSMGetDocument: t.procedure
    .input(GetDocumentRequestSchema)
    .output(GetDocumentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
