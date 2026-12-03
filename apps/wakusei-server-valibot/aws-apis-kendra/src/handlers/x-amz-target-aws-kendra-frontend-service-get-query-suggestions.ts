import { os } from '@orpc/server'
import { GetQuerySuggestionsRequestSchema, GetQuerySuggestionsResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions',
    description:
      '<p>Fetches the queries that are suggested to your users.</p> <p> <code>GetQuerySuggestions</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(GetQuerySuggestionsRequestSchema)
  .output(GetQuerySuggestionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
