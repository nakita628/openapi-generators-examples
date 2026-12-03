import { os } from '@orpc/server'
import {
  StartTextTranslationJobRequestSchema,
  StartTextTranslationJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    description:
      '<p>Starts an asynchronous batch translation job. Use batch translation jobs to translate large volumes of text across multiple documents at once. For batch translation, you can input documents with different source languages (specify <code>auto</code> as the source language). You can specify one or more target languages. Batch translation translates each input document into each of the target languages. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/async.html">Asynchronous batch processing</a>.</p> <p>Batch translation jobs can be described with the <a>DescribeTextTranslationJob</a> operation, listed with the <a>ListTextTranslationJobs</a> operation, and stopped with the <a>StopTextTranslationJob</a> operation.</p>',
    successDescription: 'Success',
  })
  .input(StartTextTranslationJobRequestSchema)
  .output(StartTextTranslationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
