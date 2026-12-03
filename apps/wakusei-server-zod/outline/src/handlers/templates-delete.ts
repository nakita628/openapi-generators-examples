import { os } from '@orpc/server'
import * as z from 'zod'

export const postTemplatesDelete = os
  .route({
    method: 'POST',
    path: '/templates.delete',
    tags: ['Templates'],
    summary: 'Delete a template',
    description:
      'Delete a template by its unique identifier. This will soft-delete the template, it can be restored later.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
