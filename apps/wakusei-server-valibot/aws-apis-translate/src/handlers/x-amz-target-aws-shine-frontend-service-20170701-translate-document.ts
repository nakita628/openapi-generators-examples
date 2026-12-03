import { os } from '@orpc/server'
import { TranslateDocumentRequestSchema, TranslateDocumentResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701TranslateDocument = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
    description:
      '<p>Translates the input document from the source language to the target language. This synchronous operation supports plain text or HTML for the input document. <code>TranslateDocument</code> supports translations from English to any supported language, and from any supported language to English. Therefore, specify either the source language code or the target language code as “en” (English). </p> <p> <code>TranslateDocument</code> does not support language auto-detection. </p> <p> If you set the <code>Formality</code> parameter, the request will fail if the target language does not support formality. For a list of target languages that support formality, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-formality.html">Setting formality</a>. </p>',
    successDescription: 'Success',
  })
  .input(TranslateDocumentRequestSchema)
  .output(TranslateDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
