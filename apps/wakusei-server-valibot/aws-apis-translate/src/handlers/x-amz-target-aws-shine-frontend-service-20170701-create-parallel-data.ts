import { os } from '@orpc/server'
import { CreateParallelDataRequestSchema, CreateParallelDataResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701CreateParallelData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
    description:
      'Creates a parallel data resource in Amazon Translate by importing an input file from Amazon S3. Parallel data files contain examples that show how you want segments of text to be translated. By adding parallel data, you can influence the style, tone, and word choice in your translation output.',
    successDescription: 'Success',
  })
  .input(CreateParallelDataRequestSchema)
  .output(CreateParallelDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
