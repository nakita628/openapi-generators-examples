import { os } from '@orpc/server'
import { DeleteDataCatalogInputSchema, DeleteDataCatalogOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaDeleteDataCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
    description: 'Deletes a data catalog.',
    successDescription: 'Success',
  })
  .input(DeleteDataCatalogInputSchema)
  .output(DeleteDataCatalogOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
