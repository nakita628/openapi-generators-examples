import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      securityProfileName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetBehaviorModelTrainingSummariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
