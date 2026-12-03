import { os } from '@orpc/server'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729DeleteRegexPatternSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
    description: 'Deletes the specified <a>RegexPatternSet</a>.',
    successDescription: 'Success',
  })
  .input(DeleteRegexPatternSetRequestSchema)
  .output(DeleteRegexPatternSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
