import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the fleet.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the fleet.',
          ),
        ),
      ),
    }),
  )
  .output(CreateFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
