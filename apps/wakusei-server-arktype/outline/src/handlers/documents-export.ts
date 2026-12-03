import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'paperSize?': type('string').describe('Paper size for PDF export (e.g., "A4", "Letter")'),
      'signedUrls?': type('number').describe(
        'How long signed URLs should remain valid for attachment links (in seconds)',
      ),
      'includeChildDocuments?': type('boolean').describe(
        'Whether to include child documents in the export. Using this option will always return a zip file.',
      ),
    }),
  )
  .output(type({ 'data?': type('string').describe('The document content in Markdown formatting') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
