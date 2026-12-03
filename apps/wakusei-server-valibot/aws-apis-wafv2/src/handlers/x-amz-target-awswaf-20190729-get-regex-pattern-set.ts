import { os } from '@orpc/server'
import { GetRegexPatternSetRequestSchema, GetRegexPatternSetResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetRegexPatternSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
    description: 'Retrieves the specified <a>RegexPatternSet</a>.',
    successDescription: 'Success',
  })
  .input(GetRegexPatternSetRequestSchema)
  .output(GetRegexPatternSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
