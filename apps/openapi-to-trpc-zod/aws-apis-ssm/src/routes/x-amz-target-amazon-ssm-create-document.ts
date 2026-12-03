import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDocumentRequestSchema, CreateDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateDocumentRouter = t.router({
  postXAmzTargetAmazonSSMCreateDocument: t.procedure
    .input(CreateDocumentRequestSchema)
    .output(CreateDocumentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
