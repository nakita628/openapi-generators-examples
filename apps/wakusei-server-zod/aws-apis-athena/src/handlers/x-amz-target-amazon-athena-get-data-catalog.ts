import { os } from '@orpc/server'
import { GetDataCatalogInputSchema, GetDataCatalogOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetDataCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetDataCatalog',
    description: 'Returns the specified data catalog.',
    successDescription: 'Success',
  })
  .input(GetDataCatalogInputSchema)
  .output(GetDataCatalogOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
