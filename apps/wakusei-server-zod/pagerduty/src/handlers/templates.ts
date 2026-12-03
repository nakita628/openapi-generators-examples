import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
      template_type: z.string().default('status_update').exactOptional(),
      sort_by: z
        .enum(['name', 'name:asc', 'name:desc', 'created_at', 'created_at:asc', 'created_at:desc'])
        .default('created_at:asc')
        .exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ templates: z.array(TemplateSchema) })))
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
  .input(z.object({ template: EditableTemplateSchema }))
  .output(z.object({ template: TemplateSchema }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ template: TemplateSchema }))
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
  .input(z.object({ id: z.string(), template: EditableTemplateSchema }))
  .output(z.object({ template: TemplateSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      fields: z.array(
        z.object({
          data_type: z
            .enum(['boolean', 'integer', 'float', 'string', 'datetime', 'url'])
            .meta({ description: 'The kind of data the template field is allowed to contain.' })
            .exactOptional(),
          default_value: z
            .string()
            .nullable()
            .meta({ description: 'The default value of the template field.' })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({ description: 'A short description of the template field.' })
            .exactOptional(),
          domain_name: z
            .object({ order: z.int().exactOptional(), summary: z.string().exactOptional() })
            .exactOptional(),
          example: z
            .string()
            .nullable()
            .meta({ description: 'An example value for the template field.' })
            .exactOptional(),
          keyword: z.string().nullable().exactOptional(),
          summary: z
            .string()
            .meta({ description: 'A short summary of the template field.' })
            .exactOptional(),
          type: z
            .enum(['standard_field', 'custom_field'])
            .meta({ description: 'The type of template field.' })
            .exactOptional(),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
