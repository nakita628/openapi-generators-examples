import { os } from '@orpc/server'
import {
  GetSearchSuggestionsRequestSchema,
  GetSearchSuggestionsResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerGetSearchSuggestions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.GetSearchSuggestions',
    description:
      'An auto-complete API for the search functionality in the SageMaker console. It returns suggestions of possible matches for the property name to use in <code>Search</code> queries. Provides suggestions for <code>HyperParameters</code>, <code>Tags</code>, and <code>Metrics</code>.',
    successDescription: 'Success',
  })
  .input(GetSearchSuggestionsRequestSchema)
  .output(GetSearchSuggestionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
