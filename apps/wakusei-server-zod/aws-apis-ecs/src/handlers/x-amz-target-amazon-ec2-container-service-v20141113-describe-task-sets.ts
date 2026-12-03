import { os } from '@orpc/server'
import { DescribeTaskSetsRequestSchema, DescribeTaskSetsResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTaskSets',
    description:
      'Describes the task sets in the specified cluster and service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DescribeTaskSetsRequestSchema)
  .output(DescribeTaskSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
