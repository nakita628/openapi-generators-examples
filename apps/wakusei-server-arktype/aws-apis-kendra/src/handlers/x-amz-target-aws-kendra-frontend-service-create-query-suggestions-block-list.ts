import { os } from '@orpc/server'
import {
  CreateQuerySuggestionsBlockListRequestSchema,
  CreateQuerySuggestionsBlockListResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList',
    description:
      '<p>Creates a block list to exlcude certain queries from suggestions.</p> <p>Any query that contains words or phrases specified in the block list is blocked or filtered out from being shown as a suggestion.</p> <p>You need to provide the file location of your block list text file in your S3 bucket. In your text file, enter each block word or phrase on a separate line.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p> <p> <code>CreateQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p> <p>For an example of creating a block list for query suggestions using the Python SDK, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-suggestions.html#suggestions-block-list">Query suggestions block list</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateQuerySuggestionsBlockListRequestSchema)
  .output(CreateQuerySuggestionsBlockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
