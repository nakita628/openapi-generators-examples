import { os } from '@orpc/server'
import {
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729ListRegexPatternSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
    description:
      'Retrieves an array of <a>RegexPatternSetSummary</a> objects for the regex pattern sets that you manage.',
    successDescription: 'Success',
  })
  .input(ListRegexPatternSetsRequestSchema)
  .output(ListRegexPatternSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
