import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

export const postTemplatesRestore = os
  .route({
    method: 'POST',
    path: '/templates.restore',
    tags: ['Templates'],
    summary: 'Restore a template',
    description: 'Restore a previously deleted template by its unique identifier.',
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
  .output(
    z.object({
      data: TemplateSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
