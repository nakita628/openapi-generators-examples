import { os } from '@orpc/server'
import * as z from 'zod'

export const postPinsDelete = os
  .route({
    method: 'POST',
    path: '/pins.delete',
    tags: ['Pins'],
    summary: 'Delete a pin',
    description:
      'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the pin.' }) }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
