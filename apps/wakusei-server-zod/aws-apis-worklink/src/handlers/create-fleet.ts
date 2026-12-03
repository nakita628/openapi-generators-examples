import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetName: z
        .string()
        .regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
        .min(1)
        .max(48)
        .meta({ description: 'A unique name for the fleet.' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({ description: 'The fleet name to display.' })
        .exactOptional(),
      OptimizeForEndUserLocation: z
        .boolean()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: ' The tags to add to the resource. A tag is a key-value pair.' })
        .exactOptional(),
    }),
  )
  .output(CreateFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
