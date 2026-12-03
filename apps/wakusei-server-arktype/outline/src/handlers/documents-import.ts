import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
