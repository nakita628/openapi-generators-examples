import { os } from '@orpc/server'
import {
  DescribeDocumentClassificationJobRequestSchema,
  DescribeDocumentClassificationJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeDocumentClassificationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassificationJob',
    description:
      'Gets the properties associated with a document classification job. Use this operation to get the status of a classification job.',
    successDescription: 'Success',
  })
  .input(DescribeDocumentClassificationJobRequestSchema)
  .output(DescribeDocumentClassificationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
