import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../components'

export const postDocumentsMove = os
  .route({
    method: 'POST',
    path: '/documents.move',
    tags: ['Documents'],
    summary: 'Move a document',
    description:
      'Move a document to a new location or collection. If no parent document is provided, the document will be moved to the collection root.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'parentDocumentId?': 'string.uuid',
      'index?': type('number').describe('The position index in the collection structure'),
    }),
  )
  .output(
    type({
      'data?': type({
        'documents?': type(DocumentSchema).array(),
        'collections?': type(CollectionSchema).array(),
      }),
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
