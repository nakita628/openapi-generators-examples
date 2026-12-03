import { os } from '@orpc/server'
import {
  DescribeTextTranslationJobRequestSchema,
  DescribeTextTranslationJobResponseSchema,
} from '../components'

export const postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    description:
      'Gets the properties associated with an asynchronous batch translation job including name, ID, status, source and target languages, input/output S3 buckets, and so on.',
    successDescription: 'Success',
  })
  .input(DescribeTextTranslationJobRequestSchema)
  .output(DescribeTextTranslationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
