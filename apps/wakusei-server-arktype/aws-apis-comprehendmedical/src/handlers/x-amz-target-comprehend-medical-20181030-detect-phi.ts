import { os } from '@orpc/server'
import { DetectPHIRequestSchema, DetectPHIResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030DetectPHI = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DetectPHI',
    description:
      ' Inspects the clinical text for protected health information (PHI) entities and returns the entity category, location, and confidence score for each entity. Amazon Comprehend Medical only detects entities in English language texts.',
    successDescription: 'Success',
  })
  .input(DetectPHIRequestSchema)
  .output(DetectPHIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
