import { os } from '@orpc/server'
import { DetectPiiEntitiesRequestSchema, DetectPiiEntitiesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DetectPiiEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectPiiEntities',
    description:
      'Inspects the input text for entities that contain personally identifiable information (PII) and returns information about them.',
    successDescription: 'Success',
  })
  .input(DetectPiiEntitiesRequestSchema)
  .output(DetectPiiEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
