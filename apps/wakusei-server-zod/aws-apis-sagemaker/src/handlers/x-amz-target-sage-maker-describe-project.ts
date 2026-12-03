import { os } from '@orpc/server'
import { DescribeProjectInputSchema, DescribeProjectOutputSchema } from '../components'

export const postXAmzTargetSageMakerDescribeProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeProject',
    description: 'Describes the details of a project.',
    successDescription: 'Success',
  })
  .input(DescribeProjectInputSchema)
  .output(DescribeProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
