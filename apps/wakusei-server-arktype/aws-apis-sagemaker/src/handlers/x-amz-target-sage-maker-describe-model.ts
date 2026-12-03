import { os } from '@orpc/server'
import { DescribeModelInputSchema, DescribeModelOutputSchema } from '../components'

export const postXAmzTargetSageMakerDescribeModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeModel',
    description: 'Describes a model that you created using the <code>CreateModel</code> API.',
    successDescription: 'Success',
  })
  .input(DescribeModelInputSchema)
  .output(DescribeModelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
