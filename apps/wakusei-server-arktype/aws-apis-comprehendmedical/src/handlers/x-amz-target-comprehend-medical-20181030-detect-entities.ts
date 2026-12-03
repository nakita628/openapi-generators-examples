import { os } from '@orpc/server'
import { DetectEntitiesRequestSchema, DetectEntitiesResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030DetectEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntities',
    description:
      '<p>The <code>DetectEntities</code> operation is deprecated. You should use the <a>DetectEntitiesV2</a> operation instead.</p> <p> Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information .</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DetectEntitiesRequestSchema)
  .output(DetectEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
