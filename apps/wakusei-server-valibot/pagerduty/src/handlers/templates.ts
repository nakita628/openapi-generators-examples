import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
      template_type: v.optional(v.optional(v.string(), 'status_update')),
      sort_by: v.optional(
        v.optional(
          v.picklist([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ]),
          'created_at:asc',
        ),
      ),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ templates: v.array(TemplateSchema) })]))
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
  .input(v.object({ template: EditableTemplateSchema }))
  .output(v.object({ template: TemplateSchema }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ template: TemplateSchema }))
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
  .input(v.object({ id: v.string(), template: EditableTemplateSchema }))
  .output(v.object({ template: TemplateSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      fields: v.array(
        v.partial(
          v.object({
            data_type: v.pipe(
              v.picklist(['boolean', 'integer', 'float', 'string', 'datetime', 'url']),
              v.description('The kind of data the template field is allowed to contain.'),
            ),
            default_value: v.pipe(
              v.nullable(v.string()),
              v.description('The default value of the template field.'),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description('A short description of the template field.'),
            ),
            domain_name: v.partial(
              v.object({ order: v.pipe(v.number(), v.integer()), summary: v.string() }),
            ),
            example: v.pipe(
              v.nullable(v.string()),
              v.description('An example value for the template field.'),
            ),
            keyword: v.nullable(v.string()),
            summary: v.pipe(v.string(), v.description('A short summary of the template field.')),
            type: v.pipe(
              v.picklist(['standard_field', 'custom_field']),
              v.description('The type of template field.'),
            ),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
