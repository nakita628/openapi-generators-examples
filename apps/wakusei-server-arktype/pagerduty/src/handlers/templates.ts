import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EditableTemplateSchema,
  PaginationSchema,
  RenderedTemplateSchema,
  TemplateSchema,
} from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Templates'],
    summary: 'List templates',
    description:
      'Get a list of all the template on an account\n\nScoped OAuth requires: `templates.read`\n',
    successDescription: 'A paginated array of templates.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'query?': type('string'),
      'template_type?': type('string'),
      'sort_by?': type(
        "'name' | 'name:asc' | 'name:desc' | 'created_at' | 'created_at:asc' | 'created_at:desc'",
      ),
    }),
  )
  .output(type(PaginationSchema).and(type({ templates: type(TemplateSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
  .route({
    method: 'POST',
    path: '/templates',
    tags: ['Templates'],
    summary: 'Create a template',
    description: 'Create a new template\n\nScoped OAuth requires: `templates.write`\n',
    successStatus: 201,
    successDescription: 'Template successfully created',
  })
  .input(type({ template: EditableTemplateSchema }))
  .output(type({ template: TemplateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesId = os
  .route({
    method: 'GET',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Get a template',
    description:
      'Get a single template on the account\n\nScoped OAuth requires: `templates.read`\n',
    successDescription: 'Successful operation',
  })
  .input(type({ id: type('string') }))
  .output(type({ template: TemplateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesId = os
  .route({
    method: 'PUT',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Update a template',
    description: 'Update an existing template\n\nScoped OAuth requires: `templates.write`\n',
    successDescription: 'Successful operation',
  })
  .input(type({ id: type('string'), template: EditableTemplateSchema }))
  .output(type({ template: TemplateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/templates/{id}',
    tags: ['Templates'],
    summary: 'Delete a template',
    description:
      'Delete a specific of templates on the account\n\nScoped OAuth requires: `templates.write`\n',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesIdRender = os
  .route({
    method: 'POST',
    path: '/templates/{id}/render',
    tags: ['Templates'],
    summary: 'Render a template',
    description:
      'Render a template. This endpoint has a variable request body depending on the template type. For the `status_update` template type, the caller will provide the incident id, and a status update message.\n\nScoped OAuth requires: `templates.read`\n',
    successDescription: 'Successful operation',
  })
  .input(type({ id: type('string') }))
  .output(RenderedTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesFields = os
  .route({
    method: 'GET',
    path: '/templates/fields',
    tags: ['Templates'],
    summary: 'List template fields',
    description:
      'Get a list of fields that can be used on the account templates.\n\nScoped OAuth requires: `templates.read`\n',
    successDescription: 'An array of template fields.',
  })
  .output(
    type({
      fields: type(
        type({
          'data_type?': type(
            "'boolean' | 'integer' | 'float' | 'string' | 'datetime' | 'url'",
          ).describe('The kind of data the template field is allowed to contain.'),
          'default_value?': type('string | null').describe(
            'The default value of the template field.',
          ),
          'description?': type('string | null').describe(
            'A short description of the template field.',
          ),
          'domain_name?': type({ 'order?': 'number.integer', 'summary?': 'string' }),
          'example?': type('string | null').describe('An example value for the template field.'),
          'keyword?': 'string | null',
          'summary?': type('string').describe('A short summary of the template field.'),
          'type?': type("'standard_field' | 'custom_field'").describe(
            'The type of template field.',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
