import { os } from '@orpc/server'
import { DeleteModelPackageInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelPackage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelPackage',
    description:
      '<p>Deletes a model package.</p> <p>A model package is used to create SageMaker models or list on Amazon Web Services Marketplace. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker.</p>',
    successDescription: 'Success',
  })
  .input(DeleteModelPackageInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
