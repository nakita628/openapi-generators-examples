import { os } from '@orpc/server'
import { UpdateQuerySuggestionsConfigRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig',
    description:
      "<p>Updates the settings of query suggestions for an index.</p> <p>Amazon Kendra supports partial updates, so you only need to provide the fields you want to update.</p> <p>If an update is currently processing (i.e. 'happening'), you need to wait for the update to finish before making another update.</p> <p>Updates to query suggestions settings might not take effect right away. The time for your updated settings to take effect depends on the updates made and the number of search queries in your index.</p> <p>You can still enable/disable query suggestions at any time.</p> <p> <code>UpdateQuerySuggestionsConfig</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>",
    successDescription: 'Success',
  })
  .input(UpdateQuerySuggestionsConfigRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
