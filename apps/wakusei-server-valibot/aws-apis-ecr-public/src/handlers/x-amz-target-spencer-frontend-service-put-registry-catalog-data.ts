import { os } from '@orpc/server'
import {
  PutRegistryCatalogDataRequestSchema,
  PutRegistryCatalogDataResponseSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServicePutRegistryCatalogData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.PutRegistryCatalogData',
    description: 'Create or update the catalog data for a public registry.',
    successDescription: 'Success',
  })
  .input(PutRegistryCatalogDataRequestSchema)
  .output(PutRegistryCatalogDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
