import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
      paperSize: v.optional(
        v.pipe(v.string(), v.description('Paper size for PDF export (e.g., "A4", "Letter")')),
      ),
      signedUrls: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'How long signed URLs should remain valid for attachment links (in seconds)',
          ),
        ),
      ),
      includeChildDocuments: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to include child documents in the export. Using this option will always return a zip file.',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.pipe(v.string(), v.description('The document content in Markdown formatting')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
