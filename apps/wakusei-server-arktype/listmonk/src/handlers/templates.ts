import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      no_body: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'data?': type(TemplateSchema).array() }))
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
  .output(type({ 'data?': TemplateSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'no_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'data?': TemplateSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string').describe('Name of the template'),
      'type?': type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
      'subject?': type('string').describe('Subject line for the template (only for tx)'),
      'body_source?': type('string').describe(
        'JSON source for the email-builder template (only for campaign_visual)',
      ),
      'body?': type('string').describe('HTML body of the template'),
    }),
  )
  .output(type({ 'data?': TemplateSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
