import { os } from '@orpc/server'
import { CreateConstraintInputSchema, CreateConstraintOutputSchema } from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceCreateConstraint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint',
    description:
      '<p>Creates a constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
    successDescription: 'Success',
  })
  .input(CreateConstraintInputSchema)
  .output(CreateConstraintOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
