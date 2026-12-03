import { os } from '@orpc/server'
import * as z from 'zod'

export const postDataAttributesDelete = os
  .route({
    method: 'POST',
    path: '/dataAttributes.delete',
    tags: ['DataAttributes'],
    summary: 'Delete a data attribute',
    description: 'Delete a data attribute. Only admins can delete data attributes.',
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
