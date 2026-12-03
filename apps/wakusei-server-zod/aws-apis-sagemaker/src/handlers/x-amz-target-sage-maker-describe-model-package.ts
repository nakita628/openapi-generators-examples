import { os } from '@orpc/server'
import { DescribeModelPackageInputSchema, DescribeModelPackageOutputSchema } from '../components'

export const postXAmzTargetSageMakerDescribeModelPackage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModelPackage',
    description:
      '<p>Returns a description of the specified model package, which is used to create SageMaker models or list them on Amazon Web Services Marketplace.</p> <p>To create models in SageMaker, buyers can subscribe to model packages listed on Amazon Web Services Marketplace.</p>',
    successDescription: 'Success',
  })
  .input(DescribeModelPackageInputSchema)
  .output(DescribeModelPackageOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
