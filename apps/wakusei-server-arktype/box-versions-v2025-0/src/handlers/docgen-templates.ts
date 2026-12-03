import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ template_id: type('string') }))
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
  .input(type({ template_id: type('string') }))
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
    type({
      template_id: type('string'),
      'template_version_id?': type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(DocGenTagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
