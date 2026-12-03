import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({
          description:
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
        })
        .exactOptional(),
      OptimizeForEndUserLocation: z
        .boolean()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateFleetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
