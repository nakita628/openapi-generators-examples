import { os } from '@orpc/server'
import { BatchDetectEntitiesRequestSchema, BatchDetectEntitiesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127BatchDetectEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectEntities',
    description:
      'Inspects the text of a batch of documents for named entities and returns information about them. For more information about named entities, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide. ',
    successDescription: 'Success',
  })
  .input(BatchDetectEntitiesRequestSchema)
  .output(BatchDetectEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
