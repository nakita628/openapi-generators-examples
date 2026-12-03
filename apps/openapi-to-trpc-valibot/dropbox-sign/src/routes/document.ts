import { initTRPC, TRPCError } from '@trpc/server'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const documentRouter = t.router({
  postDocumentDetectFields: t.procedure
    .input(DocumentFieldDetectionRequestSchema)
    .output(DocumentFieldDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
