import { os } from '@orpc/server'
import { DeleteTaskSetRequestSchema, DeleteTaskSetResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteTaskSet',
    description:
      'Deletes a specified task set within a service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(DeleteTaskSetRequestSchema)
  .output(DeleteTaskSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
