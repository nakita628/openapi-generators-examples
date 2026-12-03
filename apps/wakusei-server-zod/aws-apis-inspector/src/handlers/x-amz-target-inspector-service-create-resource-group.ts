import { os } from '@orpc/server'
import { CreateResourceGroupRequestSchema, CreateResourceGroupResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceCreateResourceGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.CreateResourceGroup',
    description:
      'Creates a resource group using the specified set of tags (key and value pairs) that are used to select the EC2 instances to be included in an Amazon Inspector assessment target. The created resource group is then used to create an Amazon Inspector assessment target. For more information, see <a>CreateAssessmentTarget</a>.',
    successDescription: 'Success',
  })
  .input(CreateResourceGroupRequestSchema)
  .output(CreateResourceGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
