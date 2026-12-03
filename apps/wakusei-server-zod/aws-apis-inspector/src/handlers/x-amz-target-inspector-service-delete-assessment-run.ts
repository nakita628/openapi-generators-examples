import { os } from '@orpc/server'
import { DeleteAssessmentRunRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceDeleteAssessmentRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DeleteAssessmentRun',
    description: 'Deletes the assessment run that is specified by the ARN of the assessment run.',
    successDescription: 'Success',
  })
  .input(DeleteAssessmentRunRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
