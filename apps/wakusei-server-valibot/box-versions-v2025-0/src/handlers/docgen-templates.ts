import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
  .input(v.object({ template_id: v.string() }))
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
  .input(v.object({ template_id: v.string() }))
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
    v.object({
      template_id: v.string(),
      template_version_id: v.optional(v.string()),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(DocGenTagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
