import { os } from '@orpc/server'
import { CreateTagOptionInputSchema, CreateTagOptionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCreateTagOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption',
    description: 'Creates a TagOption.',
    successDescription: 'Success',
  })
  .input(CreateTagOptionInputSchema)
  .output(CreateTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
