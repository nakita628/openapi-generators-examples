import { os } from '@orpc/server'
import * as v from 'valibot'
import { NavigationNodeSchema } from '../components'

export const postCollectionsDocuments = os
  .route({
    method: 'POST',
    path: '/collections.documents',
    tags: ['Collections'],
    summary: 'Retrieve a collections document structure',
    description:
      'Returns the document structure of a collection as a tree of navigation nodes, representing the hierarchy of documents within the collection.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the collection.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.pipe(v.array(NavigationNodeSchema), v.metadata({ examples: [[]] })) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
