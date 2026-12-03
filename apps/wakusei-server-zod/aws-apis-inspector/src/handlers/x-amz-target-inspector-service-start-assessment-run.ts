import { os } from '@orpc/server'
import { StartAssessmentRunRequestSchema, StartAssessmentRunResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceStartAssessmentRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.StartAssessmentRun',
    description:
      'Starts the assessment run specified by the ARN of the assessment template. For this API to function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS account.',
    successDescription: 'Success',
  })
  .input(StartAssessmentRunRequestSchema)
  .output(StartAssessmentRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
