import { os } from '@orpc/server'
import {
  PutRepositoryCatalogDataRequestSchema,
  PutRepositoryCatalogDataResponseSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServicePutRepositoryCatalogData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.PutRepositoryCatalogData',
    description: 'Creates or updates the catalog data for a repository in a public registry.',
    successDescription: 'Success',
  })
  .input(PutRepositoryCatalogDataRequestSchema)
  .output(PutRepositoryCatalogDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
