import { os } from '@orpc/server'
import * as z from 'zod'

export const postDocumentsExport = os
  .route({
    method: 'POST',
    path: '/documents.export',
    tags: ['Documents'],
    summary: 'Export a document.',
    description:
      'Export a document in Markdown, HTML, PDF, or TextBundle format. The response format is determined by the Accept header (`text/markdown`, `text/html`, `application/pdf`, or `application/x-textbundle`). Optionally include child documents in the export as a zip file.',
  })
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
          description: 'How long signed URLs should remain valid for attachment links (in seconds)',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
