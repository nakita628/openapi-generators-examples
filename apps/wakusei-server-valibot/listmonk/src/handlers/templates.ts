import { os } from '@orpc/server'
import * as v from 'valibot'
import { NewTemplateSchema, TemplateSchema } from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Templates'],
    description: 'handles retrieval of templates',
    successDescription: 'response',
  })
  .input(
    v.object({
      no_body: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(TemplateSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
  .route({
    method: 'POST',
    path: '/templates',
    tags: ['Templates'],
    description: 'handles template creation',
    successDescription: 'response',
  })
  .input(NewTemplateSchema)
  .output(v.partial(v.object({ data: TemplateSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesId = os
  .route({
    method: 'GET',
    path: '/templates/{id}',
    tags: ['Templates'],
    description: 'handles retrieval of templates',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      no_body: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TemplateSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesId = os
  .route({
    method: 'PUT',
    path: '/templates/{id}',
    tags: ['Templates'],
    description: 'handles template modification',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of the template'))),
      type: v.optional(
        v.pipe(
          v.picklist(['campaign', 'campaign_visual', 'tx']),
          v.description('Type of the template'),
        ),
      ),
      subject: v.optional(
        v.pipe(v.string(), v.description('Subject line for the template (only for tx)')),
      ),
      body_source: v.optional(
        v.pipe(
          v.string(),
          v.description('JSON source for the email-builder template (only for campaign_visual)'),
        ),
      ),
      body: v.optional(v.pipe(v.string(), v.description('HTML body of the template'))),
    }),
  )
  .output(v.partial(v.object({ data: TemplateSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/templates/{id}',
    tags: ['Templates'],
    description: 'handles deletion of templates',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesPreview = os
  .route({
    method: 'POST',
    path: '/templates/preview',
    tags: ['Templates'],
    description: 'get the HTML preview of a template.',
    successDescription: 'response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesIdPreview = os
  .route({
    method: 'GET',
    path: '/templates/{id}/preview',
    tags: ['Templates'],
    description: 'renders the HTML preview of a template.',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesIdDefault = os
  .route({
    method: 'PUT',
    path: '/templates/{id}/default',
    tags: ['Templates'],
    description: 'handles template modification.',
    successDescription: 'response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
