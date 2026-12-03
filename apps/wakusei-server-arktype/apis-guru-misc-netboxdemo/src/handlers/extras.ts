import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigContextSchema,
  ExportTemplateSchema,
  GraphSchema,
  ImageAttachmentSchema,
  ObjectChangeSchema,
  TagSchema,
  WritableConfigContextSchema,
  WritableExportTemplateSchema,
} from '../components'

export const getExtrasCustomFieldChoices = os
  .route({ method: 'GET', path: '/extras/_custom_field_choices/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomFieldChoicesId = os
  .route({ method: 'GET', path: '/extras/_custom_field_choices/{id}/', tags: ['extras'] })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasConfigContexts = os
  .route({
    method: 'GET',
    path: '/extras/config-contexts/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'is_active?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'platform_id?': type('string'),
      'platform?': type('string'),
      'cluster_group_id?': type('string'),
      'cluster_group?': type('string'),
      'cluster_id?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'platform_id__n?': type('string'),
      'platform__n?': type('string'),
      'cluster_group_id__n?': type('string'),
      'cluster_group__n?': type('string'),
      'cluster_id__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'tag__n?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ConfigContextSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasConfigContexts = os
  .route({ method: 'POST', path: '/extras/config-contexts/', tags: ['extras'], successStatus: 201 })
  .input(WritableConfigContextSchema)
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasConfigContextsId = os
  .route({
    method: 'GET',
    path: '/extras/config-contexts/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasConfigContextsId = os
  .route({ method: 'PUT', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'clusters?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      data: type('string'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'is_active?': type('boolean'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'platforms?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'regions?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'roles?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'sites?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'tenant_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tenants?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasConfigContextsId = os
  .route({
    method: 'DELETE',
    path: '/extras/config-contexts/{id}/',
    tags: ['extras'],
    successStatus: 204,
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

export const patchExtrasConfigContextsId = os
  .route({ method: 'PATCH', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'clusters?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      data: type('string'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'is_active?': type('boolean'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'platforms?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'regions?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'roles?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'sites?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'tenant_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tenants?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplates = os
  .route({
    method: 'GET',
    path: '/extras/export-templates/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'content_type?': type('string'),
      'name?': type('string'),
      'template_language?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'content_type__n?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'template_language__n?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ExportTemplateSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasExportTemplates = os
  .route({
    method: 'POST',
    path: '/extras/export-templates/',
    tags: ['extras'],
    successStatus: 201,
  })
  .input(WritableExportTemplateSchema)
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplatesId = os
  .route({
    method: 'GET',
    path: '/extras/export-templates/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasExportTemplatesId = os
  .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      content_type: type('string'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'file_extension?': type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe('Extension to append to the rendered filename'),
      'mime_type?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Defaults to <code>text/plain</code>'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      template_code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        ),
      'template_language?': type("'django' | 'jinja2'"),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasExportTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/extras/export-templates/{id}/',
    tags: ['extras'],
    successStatus: 204,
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

export const patchExtrasExportTemplatesId = os
  .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      content_type: type('string'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'file_extension?': type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe('Extension to append to the rendered filename'),
      'mime_type?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Defaults to <code>text/plain</code>'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      template_code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        ),
      'template_language?': type("'django' | 'jinja2'"),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasGraphs = os
  .route({
    method: 'GET',
    path: '/extras/graphs/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'type?': type('string'),
      'name?': type('string'),
      'template_language?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'type__n?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'template_language__n?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GraphSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasGraphs = os
  .route({ method: 'POST', path: '/extras/graphs/', tags: ['extras'], successStatus: 201 })
  .input(GraphSchema)
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasGraphsId = os
  .route({
    method: 'GET',
    path: '/extras/graphs/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasGraphsId = os
  .route({ method: 'PUT', path: '/extras/graphs/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'link?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      source: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      'template_language?': type("'django' | 'jinja2'"),
      type: type('string'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasGraphsId = os
  .route({ method: 'DELETE', path: '/extras/graphs/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasGraphsId = os
  .route({ method: 'PATCH', path: '/extras/graphs/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'link?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      source: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      'template_language?': type("'django' | 'jinja2'"),
      type: type('string'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachments = os
  .route({
    method: 'GET',
    path: '/extras/image-attachments/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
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
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ImageAttachmentSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasImageAttachments = os
  .route({
    method: 'POST',
    path: '/extras/image-attachments/',
    tags: ['extras'],
    successStatus: 201,
  })
  .input(ImageAttachmentSchema)
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachmentsId = os
  .route({
    method: 'GET',
    path: '/extras/image-attachments/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasImageAttachmentsId = os
  .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      content_type: type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'image?': type('string.url'),
      image_height: type('number.integer >= 0 & number.integer <= 32767'),
      image_width: type('number.integer >= 0 & number.integer <= 32767'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      object_id: type('number.integer >= 0 & number.integer <= 2147483647'),
      'parent?': type({ '[string]': 'string' }),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasImageAttachmentsId = os
  .route({
    method: 'DELETE',
    path: '/extras/image-attachments/{id}/',
    tags: ['extras'],
    successStatus: 204,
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

export const patchExtrasImageAttachmentsId = os
  .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      content_type: type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'image?': type('string.url'),
      image_height: type('number.integer >= 0 & number.integer <= 32767'),
      image_width: type('number.integer >= 0 & number.integer <= 32767'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      object_id: type('number.integer >= 0 & number.integer <= 2147483647'),
      'parent?': type({ '[string]': 'string' }),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasObjectChanges = os
  .route({
    method: 'GET',
    path: '/extras/object-changes/',
    tags: ['extras'],
    description: 'Retrieve a list of recent changes.',
  })
  .input(
    type({
      'id?': type('string'),
      'user?': type('string'),
      'user_name?': type('string'),
      'request_id?': type('string'),
      'action?': type('string'),
      'changed_object_type?': type('string'),
      'changed_object_id?': type('string'),
      'object_repr?': type('string'),
      'q?': type('string'),
      'time?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'user__n?': type('string'),
      'user_name__n?': type('string'),
      'user_name__ic?': type('string'),
      'user_name__nic?': type('string'),
      'user_name__iew?': type('string'),
      'user_name__niew?': type('string'),
      'user_name__isw?': type('string'),
      'user_name__nisw?': type('string'),
      'user_name__ie?': type('string'),
      'user_name__nie?': type('string'),
      'action__n?': type('string'),
      'changed_object_type__n?': type('string'),
      'changed_object_id__n?': type('string'),
      'changed_object_id__lte?': type('string'),
      'changed_object_id__lt?': type('string'),
      'changed_object_id__gte?': type('string'),
      'changed_object_id__gt?': type('string'),
      'object_repr__n?': type('string'),
      'object_repr__ic?': type('string'),
      'object_repr__nic?': type('string'),
      'object_repr__iew?': type('string'),
      'object_repr__niew?': type('string'),
      'object_repr__isw?': type('string'),
      'object_repr__nisw?': type('string'),
      'object_repr__ie?': type('string'),
      'object_repr__nie?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ObjectChangeSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasObjectChangesId = os
  .route({
    method: 'GET',
    path: '/extras/object-changes/{id}/',
    tags: ['extras'],
    description: 'Retrieve a list of recent changes.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ObjectChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasReports = os
  .route({
    method: 'GET',
    path: '/extras/reports/',
    tags: ['extras'],
    description:
      'Compile all reports and their related results (if any). Result data is deferred in the list view.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasReportsId = os
  .route({
    method: 'GET',
    path: '/extras/reports/{id}/',
    tags: ['extras'],
    description: 'Retrieve a single Report identified as "<module>.<report>".',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasReportsIdRun = os
  .route({
    method: 'POST',
    path: '/extras/reports/{id}/run/',
    tags: ['extras'],
    description:
      'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
    successStatus: 201,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScripts = os
  .route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScriptsId = os
  .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTags = os
  .route({
    method: 'GET',
    path: '/extras/tags/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'q?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TagSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasTags = os
  .route({ method: 'POST', path: '/extras/tags/', tags: ['extras'], successStatus: 201 })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTagsId = os
  .route({
    method: 'GET',
    path: '/extras/tags/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasTagsId = os
  .route({ method: 'PUT', path: '/extras/tags/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tagged_items?': type('number.integer'),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasTagsId = os
  .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasTagsId = os
  .route({ method: 'PATCH', path: '/extras/tags/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'color?': type('string')
        .and(/^[0-9a-f]{6}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tagged_items?': type('number.integer'),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
