import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentDownloadResponseSchema, DocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          Keyword: v.string(),
          accountId: v.string(),
          docType: v.string(),
          fromDate: v.string(),
          toDate: v.string(),
        }),
      ),
    )
    .output(DocumentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(v.object({ documentId: v.string() }))
    .output(DocumentDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(v.object({ documentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
