import { os } from '@orpc/server'
import { DeleteAssessmentTargetRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceDeleteAssessmentTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
    description:
      'Deletes the assessment target that is specified by the ARN of the assessment target.',
    successDescription: 'Success',
  })
  .input(DeleteAssessmentTargetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
