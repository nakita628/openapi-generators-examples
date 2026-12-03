import { os } from '@orpc/server'

export const getMetadataDatasets = os
  .route({
    method: 'GET',
    path: '/metadata/datasets',
    tags: ['metadata'],
    summary: 'Get metadata for all datasets from SciGraph',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
