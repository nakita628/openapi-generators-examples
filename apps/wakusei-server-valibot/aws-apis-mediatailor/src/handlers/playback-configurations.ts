import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPlaybackConfigurationsResponseSchema } from '../components'

export const getPlaybackConfigurations = os
  .route({
    method: 'GET',
    path: '/playbackConfigurations',
    description:
      'Retrieves existing playback configurations. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with Configurations in AWS Elemental MediaTailor</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListPlaybackConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
