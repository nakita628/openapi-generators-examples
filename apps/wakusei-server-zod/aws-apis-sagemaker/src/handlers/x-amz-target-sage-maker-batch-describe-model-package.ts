import { os } from '@orpc/server'
import {
  BatchDescribeModelPackageInputSchema,
  BatchDescribeModelPackageOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerBatchDescribeModelPackage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
    description: 'This action batch describes a list of versioned model packages',
    successDescription: 'Success',
  })
  .input(BatchDescribeModelPackageInputSchema)
  .output(BatchDescribeModelPackageOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
