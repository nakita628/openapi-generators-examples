import { os } from '@orpc/server'
import {
  CreateRegexPatternSetRequestSchema,
  CreateRegexPatternSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729CreateRegexPatternSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
    description:
      'Creates a <a>RegexPatternSet</a>, which you reference in a <a>RegexPatternSetReferenceStatement</a>, to have WAF inspect a web request component for the specified patterns.',
    successDescription: 'Success',
  })
  .input(CreateRegexPatternSetRequestSchema)
  .output(CreateRegexPatternSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
