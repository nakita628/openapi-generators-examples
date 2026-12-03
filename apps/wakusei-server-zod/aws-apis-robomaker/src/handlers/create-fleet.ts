import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

export const postCreateFleet = os
  .route({
    method: 'POST',
    path: '/createFleet',
    description:
      '<p>Creates a fleet, a logical group of robots running the same robot application.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/[a-zA-Z0-9_\-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the fleet.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the fleet.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
