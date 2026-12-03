import { os } from '@orpc/server'
import { DeleteQuerySuggestionsBlockListRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList',
    description:
      '<p>Deletes a block list used for query suggestions for an index.</p> <p>A deleted block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to add back the queries that were previously blocked.</p> <p> <code>DeleteQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(DeleteQuerySuggestionsBlockListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
