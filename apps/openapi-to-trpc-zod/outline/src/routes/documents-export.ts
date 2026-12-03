import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const documentsExportRouter = t.router({
  postDocumentsExport: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        paperSize: z
          .string()
          .meta({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' })
          .exactOptional(),
        signedUrls: z
          .number()
          .meta({
            description:
              'How long signed URLs should remain valid for attachment links (in seconds)',
          })
          .exactOptional(),
        includeChildDocuments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to include child documents in the export. Using this option will always return a zip file.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .string()
          .meta({ description: 'The document content in Markdown formatting' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
