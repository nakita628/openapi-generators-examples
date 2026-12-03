import { os } from '@orpc/server'
import { UpdateConstraintInputSchema, UpdateConstraintOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceUpdateConstraint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint',
    description: 'Updates the specified constraint.',
    successDescription: 'Success',
  })
  .input(UpdateConstraintInputSchema)
  .output(UpdateConstraintOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
