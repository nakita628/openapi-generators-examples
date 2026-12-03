import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetBehaviorModelTrainingSummariesResponseSchema } from '../components'

export const getBehaviorModelTrainingSummaries = os
  .route({
    method: 'GET',
    path: '/behavior-model-training/summaries',
    description:
      '<p> Returns a Device Defender\'s ML Detect Security Profile training model\'s status. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetBehaviorModelTrainingSummaries</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'securityProfileName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'nextToken?': type('string'),
    }),
  )
  .output(GetBehaviorModelTrainingSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
