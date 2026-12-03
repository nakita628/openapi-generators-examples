import { os } from '@orpc/server'
import {
  DescribeCodeRepositoryInputSchema,
  DescribeCodeRepositoryOutputSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeCodeRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeCodeRepository',
    description: 'Gets details about the specified Git repository.',
    successDescription: 'Success',
  })
  .input(DescribeCodeRepositoryInputSchema)
  .output(DescribeCodeRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
