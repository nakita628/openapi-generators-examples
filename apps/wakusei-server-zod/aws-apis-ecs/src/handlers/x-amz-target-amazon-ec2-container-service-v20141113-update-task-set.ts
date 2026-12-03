import { os } from '@orpc/server'
import { UpdateTaskSetRequestSchema, UpdateTaskSetResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskSet',
    description:
      'Modifies a task set. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(UpdateTaskSetRequestSchema)
  .output(UpdateTaskSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
