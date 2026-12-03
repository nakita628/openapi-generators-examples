import { os } from '@orpc/server'
import { PutAttributesRequestSchema, PutAttributesResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
    description:
      'Create or update an attribute on an Amazon ECS resource. If the attribute doesn\'t exist, it\'s created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use <a>DeleteAttributes</a>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(PutAttributesRequestSchema)
  .output(PutAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
