import { os } from '@orpc/server'
import { type } from 'arktype'
import { NavigationNodeSchema } from '../components'

export const postDocumentsDocuments = os
  .route({
    method: 'POST',
    path: '/documents.documents',
    tags: ['Documents'],
    summary: "Retrieve a document's child structure",
    description:
      'This method returns the nested document structure (tree) for the children of the specified document.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    }),
  )
  .output(type({ 'data?': NavigationNodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
