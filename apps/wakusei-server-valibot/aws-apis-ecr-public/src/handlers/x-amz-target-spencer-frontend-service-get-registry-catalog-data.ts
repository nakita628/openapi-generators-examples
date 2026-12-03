import { os } from '@orpc/server'
import {
  GetRegistryCatalogDataRequestSchema,
  GetRegistryCatalogDataResponseSchema,
} from '../components'

export const postXAmzTargetSpencerFrontendServiceGetRegistryCatalogData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.GetRegistryCatalogData',
    description: 'Retrieves catalog metadata for a public registry.',
    successDescription: 'Success',
  })
  .input(GetRegistryCatalogDataRequestSchema)
  .output(GetRegistryCatalogDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
