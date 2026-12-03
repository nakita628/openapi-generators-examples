import { os } from '@orpc/server'
import { UpdateTagOptionInputSchema, UpdateTagOptionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateTagOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption',
    description: 'Updates the specified TagOption.',
    successDescription: 'Success',
  })
  .input(UpdateTagOptionInputSchema)
  .output(UpdateTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
