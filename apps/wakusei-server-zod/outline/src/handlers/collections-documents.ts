import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }))
  .output(
    z.object({
      data: z
        .array(NavigationNodeSchema)
        .meta({ examples: [[]] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
