import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListPlaybackConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
