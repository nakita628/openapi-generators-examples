import { os } from '@orpc/server'
import { DeleteModelPackageGroupInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelPackageGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
    description: 'Deletes the specified model group.',
    successDescription: 'Success',
  })
  .input(DeleteModelPackageGroupInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
