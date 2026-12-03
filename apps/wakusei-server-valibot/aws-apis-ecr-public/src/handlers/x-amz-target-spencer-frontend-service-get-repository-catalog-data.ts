import { os } from '@orpc/server'
import {
  GetRepositoryCatalogDataRequestSchema,
  GetRepositoryCatalogDataResponseSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
    description:
      'Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery.',
    successDescription: 'Success',
  })
  .input(GetRepositoryCatalogDataRequestSchema)
  .output(GetRepositoryCatalogDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
