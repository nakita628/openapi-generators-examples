import { os } from '@orpc/server'
import { DeleteAssessmentTemplateRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceDeleteAssessmentTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
    description:
      'Deletes the assessment template that is specified by the ARN of the assessment template.',
    successDescription: 'Success',
  })
  .input(DeleteAssessmentTemplateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
