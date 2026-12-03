import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, TemplateSchema } from '../components'

export const postDocumentsTemplatize = os
  .route({
    method: 'POST',
    path: '/documents.templatize',
    tags: ['Documents'],
    summary: 'Create a template from a document',
    description:
      'This method allows you to create a new template using an existing document as the basis',
  })
  .input(
    z.object({
      id: z.uuid(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({ description: 'Identifier for the collection where the template should be created' })
        .exactOptional(),
      publish: z.boolean().meta({ description: 'Whether the new template should be published' }),
    }),
  )
  .output(
    z.object({
      data: TemplateSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
