import { os } from '@orpc/server'
import { BatchDetectSyntaxRequestSchema, BatchDetectSyntaxResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127BatchDetectSyntax = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectSyntax',
    description:
      'Inspects the text of a batch of documents for the syntax and part of speech of the words in the document and returns information about them. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
    successDescription: 'Success',
  })
  .input(BatchDetectSyntaxRequestSchema)
  .output(BatchDetectSyntaxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
