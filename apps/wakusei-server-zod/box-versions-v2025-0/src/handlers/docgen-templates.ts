import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocGenTagsSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplateSchema,
  DocGenTemplatesSchema,
} from '../components'

export const getDocgenTemplates = os
  .route({
    method: 'GET',
    path: '/docgen_templates',
    tags: ['Box Doc Gen templates'],
    summary: 'List Box Doc Gen templates',
    description: 'Lists Box Doc Gen templates on which the user is a collaborator.',
    successDescription: 'Returns a collection of templates.',
  })
  .input(
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(DocGenTemplatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocgenTemplates = os
  .route({
    method: 'POST',
    path: '/docgen_templates',
    tags: ['Box Doc Gen templates'],
    summary: 'Create Box Doc Gen template',
    description: 'Marks a file as a Box Doc Gen template.',
    successStatus: 201,
    successDescription: 'The file which has now been marked as a Box Doc Gen template.',
  })
  .input(DocGenTemplateCreateRequestSchema)
  .output(DocGenTemplateBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocgenTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/docgen_templates/{template_id}',
    tags: ['Box Doc Gen templates'],
    summary: 'Get Box Doc Gen template by ID',
    description: 'Lists details of a specific Box Doc Gen template.',
    successDescription: 'Returns a template.',
  })
  .input(z.object({ template_id: z.string() }))
  .output(DocGenTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocgenTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/docgen_templates/{template_id}',
    tags: ['Box Doc Gen templates'],
    summary: 'Delete Box Doc Gen template',
    description: 'Unmarks file as Box Doc Gen template.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when a file is no longer marked as a Box Doc Gen template.',
  })
  .input(z.object({ template_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocgenTemplatesTemplateIdTags = os
  .route({
    method: 'GET',
    path: '/docgen_templates/{template_id}/tags',
    tags: ['Box Doc Gen templates'],
    summary: 'List all Box Doc Gen template tags in template',
    description: 'Lists all tags in a Box Doc Gen template.',
    successDescription: 'A list of document generation template tags.',
  })
  .input(
    z.object({
      template_id: z.string(),
      template_version_id: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(DocGenTagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
