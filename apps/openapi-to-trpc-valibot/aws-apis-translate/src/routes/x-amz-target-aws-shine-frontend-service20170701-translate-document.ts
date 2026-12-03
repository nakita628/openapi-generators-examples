import { initTRPC, TRPCError } from '@trpc/server'
import { TranslateDocumentRequestSchema, TranslateDocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701TranslateDocumentRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701TranslateDocument: t.procedure
    .input(TranslateDocumentRequestSchema)
    .output(TranslateDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
