import { os } from '@orpc/server'
import {
  DescribeModelPackageGroupInputSchema,
  DescribeModelPackageGroupOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeModelPackageGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
    description: 'Gets a description for the specified model group.',
    successDescription: 'Success',
  })
  .input(DescribeModelPackageGroupInputSchema)
  .output(DescribeModelPackageGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
