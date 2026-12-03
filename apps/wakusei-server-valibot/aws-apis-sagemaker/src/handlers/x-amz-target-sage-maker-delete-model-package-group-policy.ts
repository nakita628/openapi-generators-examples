import { os } from '@orpc/server'
import { DeleteModelPackageGroupPolicyInputSchema } from '../components'

export const postXAmzTargetSageMakerDeleteModelPackageGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteModelPackageGroupPolicy',
    description: 'Deletes a model group resource policy.',
    successDescription: 'Success',
  })
  .input(DeleteModelPackageGroupPolicyInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
