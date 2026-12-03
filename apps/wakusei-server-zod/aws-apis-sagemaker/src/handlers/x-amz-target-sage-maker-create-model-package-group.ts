import { os } from '@orpc/server'
import {
  CreateModelPackageGroupInputSchema,
  CreateModelPackageGroupOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateModelPackageGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
    description: 'Creates a model group. A model group contains a group of model versions.',
    successDescription: 'Success',
  })
  .input(CreateModelPackageGroupInputSchema)
  .output(CreateModelPackageGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
