import { os } from '@orpc/server'
import { GenericResponseSchema } from '../components'

export const putReindex = os
  .route({
    method: 'PUT',
    path: '/reindex',
    tags: ['Classification'],
    summary: 'Reindex embeddings',
    description:
      '**Access:** Admin role required.\n\nReindexes the embeddings for all tracked objects.\n    Requires semantic search to be enabled in the configuration. Returns a success message or an error if semantic search is not enabled.',
    successDescription: 'Successful Response',
  })
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
