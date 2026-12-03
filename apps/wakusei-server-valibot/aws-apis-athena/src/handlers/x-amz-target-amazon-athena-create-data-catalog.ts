import { os } from '@orpc/server'
import { CreateDataCatalogInputSchema, CreateDataCatalogOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaCreateDataCatalog = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreateDataCatalog',
    description:
      'Creates (registers) a data catalog with the specified name and properties. Catalogs created are visible to all users of the same Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(CreateDataCatalogInputSchema)
  .output(CreateDataCatalogOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
