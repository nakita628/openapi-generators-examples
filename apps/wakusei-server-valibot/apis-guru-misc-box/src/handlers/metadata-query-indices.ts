import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }))
  .output(MetadataQueryIndicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
