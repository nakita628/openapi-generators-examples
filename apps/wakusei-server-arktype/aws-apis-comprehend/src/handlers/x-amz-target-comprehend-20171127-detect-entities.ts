import { os } from '@orpc/server'
import { DetectEntitiesRequestSchema, DetectEntitiesResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DetectEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectEntities',
    description:
      '<p>Detects named entities in input text when you use the pre-trained model. Detects custom entities if you have a custom entity recognition model. </p> <p> When detecting named entities using the pre-trained model, use plain text as the input. For more information about named entities, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html">Entities</a> in the Comprehend Developer Guide.</p> <p>When you use a custom entity recognition model, you can input plain text or you can upload a single-page input document (text, PDF, Word, or image). </p> <p>If the system detects errors while processing a page in the input document, the API response includes an entry in <code>Errors</code> for each error. </p> <p>If the system detects a document-level error in your input document, the API returns an <code>InvalidRequestException</code> error response. For details about this exception, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/idp-inputs-sync-err.html"> Errors in semi-structured documents</a> in the Comprehend Developer Guide. </p>',
    successDescription: 'Success',
  })
  .input(DetectEntitiesRequestSchema)
  .output(DetectEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
