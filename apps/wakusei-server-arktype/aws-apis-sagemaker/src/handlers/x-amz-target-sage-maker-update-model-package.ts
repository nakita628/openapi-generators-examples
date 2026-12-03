import { os } from '@orpc/server'
import { UpdateModelPackageInputSchema, UpdateModelPackageOutputSchema } from '../components'

export const postXAmzTargetSageMakerUpdateModelPackage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateModelPackage',
    description: 'Updates a versioned model.',
    successDescription: 'Success',
  })
  .input(UpdateModelPackageInputSchema)
  .output(UpdateModelPackageOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
