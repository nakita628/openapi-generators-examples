import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

export const postDocumentsImport = os
  .route({
    method: 'POST',
    path: '/documents.import',
    tags: ['Documents'],
    summary: 'Import a file as a document',
    description:
      'This method allows you to create a new document by importing an existing file. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
  })
  .output(
    z.object({
      data: DocumentSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
