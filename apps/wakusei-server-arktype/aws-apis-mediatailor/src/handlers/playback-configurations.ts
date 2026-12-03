import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPlaybackConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
