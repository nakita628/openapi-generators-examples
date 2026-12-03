import { os } from '@orpc/server'
import { ListRecordHistoryInputSchema, ListRecordHistoryOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListRecordHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory',
    description: 'Lists the specified requests or all performed requests.',
    successDescription: 'Success',
  })
  .input(ListRecordHistoryInputSchema)
  .output(ListRecordHistoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
