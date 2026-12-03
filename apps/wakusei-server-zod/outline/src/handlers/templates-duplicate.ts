import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

export const postTemplatesDuplicate = os
  .route({
    method: 'POST',
    path: '/templates.duplicate',
    tags: ['Templates'],
    summary: 'Duplicate a template',
    description:
      'Create a copy of an existing template. Optionally override the title and target collection.',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        }),
      title: z
        .string()
        .meta({ description: 'Override the title of the duplicated template.' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: TemplateSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
