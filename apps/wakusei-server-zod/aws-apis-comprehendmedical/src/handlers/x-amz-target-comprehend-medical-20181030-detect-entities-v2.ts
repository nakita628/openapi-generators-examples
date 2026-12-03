import { os } from '@orpc/server'
import { DetectEntitiesV2RequestSchema, DetectEntitiesV2ResponseSchema } from '../components'

export const postXAmzTargetComprehendMedical20181030DetectEntitiesV2 = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
    description:
      '<p>Inspects the clinical text for a variety of medical entities and returns specific information about them such as entity category, location, and confidence score on that information. Amazon Comprehend Medical only detects medical entities in English language texts.</p> <p>The <code>DetectEntitiesV2</code> operation replaces the <a>DetectEntities</a> operation. This new action uses a different model for determining the entities in your medical text and changes the way that some entities are returned in the output. You should use the <code>DetectEntitiesV2</code> operation in all new applications.</p> <p>The <code>DetectEntitiesV2</code> operation returns the <code>Acuity</code> and <code>Direction</code> entities as attributes instead of types. </p>',
    successDescription: 'Success',
  })
  .input(DetectEntitiesV2RequestSchema)
  .output(DetectEntitiesV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
