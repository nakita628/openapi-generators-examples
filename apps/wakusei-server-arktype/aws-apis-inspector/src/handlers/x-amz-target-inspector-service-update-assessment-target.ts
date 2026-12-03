import { os } from '@orpc/server'
import { UpdateAssessmentTargetRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceUpdateAssessmentTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
    description:
      '<p>Updates the assessment target that is specified by the ARN of the assessment target.</p> <p>If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.</p>',
    successDescription: 'Success',
  })
  .input(UpdateAssessmentTargetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
