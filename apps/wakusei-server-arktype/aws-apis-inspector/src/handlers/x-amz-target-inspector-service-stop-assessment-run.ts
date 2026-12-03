import { os } from '@orpc/server'
import { StopAssessmentRunRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceStopAssessmentRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.StopAssessmentRun',
    description: 'Stops the assessment run that is specified by the ARN of the assessment run.',
    successDescription: 'Success',
  })
  .input(StopAssessmentRunRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
