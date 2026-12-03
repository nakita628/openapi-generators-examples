import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      name: type('string')
        .and(/[a-zA-Z0-9_\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the fleet.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the fleet.',
      ),
    }),
  )
  .output(CreateFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
