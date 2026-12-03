import { os } from '@orpc/server'
import * as z from 'zod'
import { NewTemplateSchema, TemplateSchema } from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Templates'],
    description: 'handles retrieval of templates',
    successDescription: 'response',
  })
  .input(z.object({ no_body: z.stringbool() }))
  .output(z.object({ data: z.array(TemplateSchema).exactOptional() }))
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
  .output(z.object({ data: TemplateSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      no_body: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({ data: TemplateSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().meta({ description: 'Name of the template' }).exactOptional(),
      type: z
        .enum(['campaign', 'campaign_visual', 'tx'])
        .meta({ description: 'Type of the template' })
        .exactOptional(),
      subject: z
        .string()
        .meta({ description: 'Subject line for the template (only for tx)' })
        .exactOptional(),
      body_source: z
        .string()
        .meta({
          description: 'JSON source for the email-builder template (only for campaign_visual)',
        })
        .exactOptional(),
      body: z.string().meta({ description: 'HTML body of the template' }).exactOptional(),
    }),
  )
  .output(z.object({ data: TemplateSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.boolean().exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
