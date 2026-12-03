import { os } from '@orpc/server'
import {
  DescribeDocumentClassifierRequestSchema,
  DescribeDocumentClassifierResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeDocumentClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassifier',
    description: 'Gets the properties associated with a document classifier.',
    successDescription: 'Success',
  })
  .input(DescribeDocumentClassifierRequestSchema)
  .output(DescribeDocumentClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
