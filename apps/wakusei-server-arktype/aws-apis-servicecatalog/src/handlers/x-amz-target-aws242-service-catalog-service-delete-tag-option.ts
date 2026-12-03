import { os } from '@orpc/server'
import { DeleteTagOptionInputSchema, DeleteTagOptionOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeleteTagOption = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption',
    description:
      '<p>Deletes the specified TagOption.</p> <p>You cannot delete a TagOption if it is associated with a product or portfolio.</p>',
    successDescription: 'Success',
  })
  .input(DeleteTagOptionInputSchema)
  .output(DeleteTagOptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
