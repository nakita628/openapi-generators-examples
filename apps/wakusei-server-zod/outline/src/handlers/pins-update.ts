import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the pin.' }),
      index: z.string().meta({ description: 'The fractional index to move the pin to.' }),
    }),
  )
  .output(
    z.object({ data: PinSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
