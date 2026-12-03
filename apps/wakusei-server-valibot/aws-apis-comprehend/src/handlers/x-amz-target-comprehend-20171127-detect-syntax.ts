import { os } from '@orpc/server'
import { DetectSyntaxRequestSchema, DetectSyntaxResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DetectSyntax = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectSyntax',
    description:
      'Inspects text for syntax and the part of speech of words in the document. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
    successDescription: 'Success',
  })
  .input(DetectSyntaxRequestSchema)
  .output(DetectSyntaxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
