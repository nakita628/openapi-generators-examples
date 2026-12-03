import { os } from '@orpc/server'
import {
  DescribeQuerySuggestionsConfigRequestSchema,
  DescribeQuerySuggestionsConfigResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig',
    description:
      '<p>Gets information on the settings of query suggestions for an index.</p> <p>This is used to check the current settings applied to query suggestions.</p> <p> <code>DescribeQuerySuggestionsConfig</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(DescribeQuerySuggestionsConfigRequestSchema)
  .output(DescribeQuerySuggestionsConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
