import { os } from '@orpc/server'
import {
  StartDocumentClassificationJobRequestSchema,
  StartDocumentClassificationJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127StartDocumentClassificationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.StartDocumentClassificationJob',
    description:
      'Starts an asynchronous document classification job. Use the <code>DescribeDocumentClassificationJob</code> operation to track the progress of the job.',
    successDescription: 'Success',
  })
  .input(StartDocumentClassificationJobRequestSchema)
  .output(StartDocumentClassificationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
