import { os } from '@orpc/server'
import { DeleteConstraintInputSchema, DeleteConstraintOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDeleteConstraint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
    description:
      '<p>Deletes the specified constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(DeleteConstraintInputSchema)
  .output(DeleteConstraintOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
