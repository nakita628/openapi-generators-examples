import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentDownloadResponseSchema, DocumentResponseSchema } from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      z.object({
        Keyword: z.string().exactOptional(),
        accountId: z.string().exactOptional(),
        docType: z.string().exactOptional(),
        fromDate: z.string().exactOptional(),
        toDate: z.string().exactOptional(),
      }),
    )
    .output(DocumentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(z.object({ documentId: z.string() }))
    .output(DocumentDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(z.object({ documentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
