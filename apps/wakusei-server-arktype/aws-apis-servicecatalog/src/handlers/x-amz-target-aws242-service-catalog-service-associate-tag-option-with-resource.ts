import { os } from '@orpc/server'
import {
  AssociateTagOptionWithResourceInputSchema,
  AssociateTagOptionWithResourceOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceAssociateTagOptionWithResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    description: 'Associate the specified TagOption with the specified portfolio or product.',
    successDescription: 'Success',
  })
  .input(AssociateTagOptionWithResourceInputSchema)
  .output(AssociateTagOptionWithResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
