import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      DisplayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
          ),
        ),
      ),
      OptimizeForEndUserLocation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateFleetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
