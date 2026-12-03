import { os } from '@orpc/server'
import { UpdateQuerySuggestionsBlockListRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockList = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList',
    description:
      '<p>Updates a block list used for query suggestions for an index.</p> <p>Updates to a block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to apply any updates to the block list. Other changes not related to the block list apply immediately.</p> <p>If a block list is updating, then you need to wait for the first update to finish before submitting another update.</p> <p>Amazon Kendra supports partial updates, so you only need to provide the fields you want to update.</p> <p> <code>UpdateQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(UpdateQuerySuggestionsBlockListRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
