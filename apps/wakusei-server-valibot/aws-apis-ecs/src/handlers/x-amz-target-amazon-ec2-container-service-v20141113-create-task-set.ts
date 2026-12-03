import { os } from '@orpc/server'
import { CreateTaskSetRequestSchema, CreateTaskSetResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateTaskSet',
    description:
      'Create a task set in the specified cluster and service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateTaskSetRequestSchema)
  .output(CreateTaskSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
