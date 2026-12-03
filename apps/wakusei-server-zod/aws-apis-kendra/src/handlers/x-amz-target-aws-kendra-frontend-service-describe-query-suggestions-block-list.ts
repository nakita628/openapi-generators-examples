import { os } from '@orpc/server'
import {
  DescribeQuerySuggestionsBlockListRequestSchema,
  DescribeQuerySuggestionsBlockListResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList',
    description:
      '<p>Gets information about a block list used for query suggestions for an index.</p> <p>This is used to check the current settings that are applied to a block list.</p> <p> <code>DescribeQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(DescribeQuerySuggestionsBlockListRequestSchema)
  .output(DescribeQuerySuggestionsBlockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
