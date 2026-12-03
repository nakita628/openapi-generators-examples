import { os } from '@orpc/server'
import * as z from 'zod'
import { MetadataQueryIndicesSchema } from '../components'

export const getMetadataQueryIndices = os
  .route({
    method: 'GET',
    path: '/metadata_query_indices',
    tags: ['Search'],
    summary: 'List metadata query indices',
    description: 'Retrieves the metadata query indices for a given scope and template key.',
    successDescription:
      'Returns a collection of metadata query indices for scope and template key.',
  })
  .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
  .output(MetadataQueryIndicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
