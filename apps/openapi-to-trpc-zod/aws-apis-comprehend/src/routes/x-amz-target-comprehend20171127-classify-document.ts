import { initTRPC, TRPCError } from '@trpc/server'
import { ClassifyDocumentRequestSchema, ClassifyDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ClassifyDocumentRouter = t.router({
  postXAmzTargetComprehend20171127ClassifyDocument: t.procedure
    .input(ClassifyDocumentRequestSchema)
    .output(ClassifyDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
