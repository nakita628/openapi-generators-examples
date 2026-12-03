import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateFleetMetadataResponseSchema } from '../components'

export const postUpdateFleetMetadata = os
  .route({
    method: 'POST',
    path: '/UpdateFleetMetadata',
    description: 'Updates fleet metadata, such as DisplayName.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The fleet name to display. The existing DisplayName is unset if null is passed.',
        ),
      'OptimizeForEndUserLocation?': type('boolean').describe(
        'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      ),
    }),
  )
  .output(UpdateFleetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
