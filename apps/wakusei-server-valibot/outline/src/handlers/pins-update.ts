import { os } from '@orpc/server'
import * as v from 'valibot'
import { PinSchema, PolicySchema } from '../components'

export const postPinsUpdate = os
  .route({
    method: 'POST',
    path: '/pins.update',
    tags: ['Pins'],
    summary: 'Update a pin',
    description: 'Update the position of an existing pin, used to reorder pinned documents.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the pin.'),
      ),
      index: v.pipe(v.string(), v.description('The fractional index to move the pin to.')),
    }),
  )
  .output(v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
