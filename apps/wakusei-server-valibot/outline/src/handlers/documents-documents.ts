import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: NavigationNodeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
