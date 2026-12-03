import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

export const postCreateFleet = os
  .route({
    method: 'POST',
    path: '/createFleet',
    description:
      'Creates a fleet. A fleet consists of resources and the configuration that delivers associated websites to authorized users who download and set up the Amazon WorkLink app.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      FleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(48),
        ),
        v.description('A unique name for the fleet.'),
      ),
      DisplayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The fleet name to display.'),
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
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags to add to the resource. A tag is a key-value pair.'),
        ),
      ),
    }),
  )
  .output(CreateFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
