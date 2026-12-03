import { os } from '@orpc/server'
import { UpdateDataCatalogInputSchema, UpdateDataCatalogOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaUpdateDataCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
    description: 'Updates the data catalog that has the specified name.',
    successDescription: 'Success',
  })
  .input(UpdateDataCatalogInputSchema)
  .output(UpdateDataCatalogOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
