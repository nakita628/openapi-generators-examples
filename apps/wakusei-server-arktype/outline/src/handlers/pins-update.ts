import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Unique identifier for the pin.'),
      index: type('string').describe('The fractional index to move the pin to.'),
    }),
  )
  .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
