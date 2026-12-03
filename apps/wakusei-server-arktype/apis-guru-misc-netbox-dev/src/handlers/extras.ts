import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigContextSchema,
  ContentTypeSchema,
  CustomFieldSchema,
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
  JobResultSchema,
  JournalEntrySchema,
  NestedTagSchema,
  ObjectChangeSchema,
  SavedFilterSchema,
  TagSchema,
  WebhookSchema,
  WritableConfigContextSchema,
  WritableCustomFieldSchema,
  WritableJournalEntrySchema,
} from '../components'

export const getExtrasConfigContexts = os
  .route({ method: 'GET', path: '/extras/config-contexts/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'is_active?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group?': type('string'),
      'site_group_id?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'location_id?': type('string'),
      'location?': type('string'),
      'device_type_id?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'platform_id?': type('string'),
      'platform?': type('string'),
      'cluster_type_id?': type('string'),
      'cluster_type?': type('string'),
      'cluster_group_id?': type('string'),
      'cluster_group?': type('string'),
      'cluster_id?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'tag_id?': type('string'),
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
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'location_id__n?': type('string'),
      'location__n?': type('string'),
      'device_type_id__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'platform_id__n?': type('string'),
      'platform__n?': type('string'),
      'cluster_type_id__n?': type('string'),
      'cluster_type__n?': type('string'),
      'cluster_group_id__n?': type('string'),
      'cluster_group__n?': type('string'),
      'cluster_id__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'tag_id__n?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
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

export const putExtrasConfigContexts = os
  .route({ method: 'PUT', path: '/extras/config-contexts/', tags: ['extras'] })
  .input(WritableConfigContextSchema)
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasConfigContexts = os
  .route({
    method: 'DELETE',
    path: '/extras/config-contexts/',
    tags: ['extras'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasConfigContexts = os
  .route({ method: 'PATCH', path: '/extras/config-contexts/', tags: ['extras'] })
  .input(WritableConfigContextSchema)
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasConfigContextsId = os
  .route({ method: 'GET', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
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
      'cluster_types?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'clusters?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      data: type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_types?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'display?': type('string'),
      'is_active?': type('boolean'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'locations?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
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
      'site_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'sites?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(type('string').and(/^[-\w]+$/))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'tenant_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tenants?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'url?': type('string.url'),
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
      'cluster_types?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'clusters?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      data: type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_types?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'display?': type('string'),
      'is_active?': type('boolean'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'locations?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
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
      'site_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'sites?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(type('string').and(/^[-\w]+$/))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'tenant_groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tenants?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'url?': type('string.url'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasContentTypes = os
  .route({
    method: 'GET',
    path: '/extras/content-types/',
    tags: ['extras'],
    description:
      'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
  })
  .input(
    type({
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app_label?': type('string'),
      'model?': type('string'),
      'q?': type('string'),
      'ordering?': type('string'),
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
      results: type(ContentTypeSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasContentTypesId = os
  .route({
    method: 'GET',
    path: '/extras/content-types/{id}/',
    tags: ['extras'],
    description:
      'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ContentTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomFields = os
  .route({ method: 'GET', path: '/extras/custom-fields/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'content_types?': type('string'),
      'name?': type('string'),
      'group_name?': type('string'),
      'required?': type('string'),
      'search_weight?': type('string'),
      'filter_logic?': type('string'),
      'ui_visibility?': type('string'),
      'weight?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'type?': type('string'),
      'content_type_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'content_types__n?': type('string'),
      'content_types__ic?': type('string'),
      'content_types__nic?': type('string'),
      'content_types__iew?': type('string'),
      'content_types__niew?': type('string'),
      'content_types__isw?': type('string'),
      'content_types__nisw?': type('string'),
      'content_types__ie?': type('string'),
      'content_types__nie?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'group_name__n?': type('string'),
      'group_name__ic?': type('string'),
      'group_name__nic?': type('string'),
      'group_name__iew?': type('string'),
      'group_name__niew?': type('string'),
      'group_name__isw?': type('string'),
      'group_name__nisw?': type('string'),
      'group_name__ie?': type('string'),
      'group_name__nie?': type('string'),
      'group_name__empty?': type('string'),
      'search_weight__n?': type('string'),
      'search_weight__lte?': type('string'),
      'search_weight__lt?': type('string'),
      'search_weight__gte?': type('string'),
      'search_weight__gt?': type('string'),
      'filter_logic__n?': type('string'),
      'ui_visibility__n?': type('string'),
      'weight__n?': type('string'),
      'weight__lte?': type('string'),
      'weight__lt?': type('string'),
      'weight__gte?': type('string'),
      'weight__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'type__n?': type('string'),
      'content_type_id__n?': type('string'),
      'content_type_id__lte?': type('string'),
      'content_type_id__lt?': type('string'),
      'content_type_id__gte?': type('string'),
      'content_type_id__gt?': type('string'),
      'ordering?': type('string'),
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
      results: type(CustomFieldSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasCustomFields = os
  .route({ method: 'POST', path: '/extras/custom-fields/', tags: ['extras'], successStatus: 201 })
  .input(WritableCustomFieldSchema)
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomFields = os
  .route({ method: 'PUT', path: '/extras/custom-fields/', tags: ['extras'] })
  .input(WritableCustomFieldSchema)
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasCustomFields = os
  .route({ method: 'DELETE', path: '/extras/custom-fields/', tags: ['extras'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasCustomFields = os
  .route({ method: 'PATCH', path: '/extras/custom-fields/', tags: ['extras'] })
  .input(WritableCustomFieldSchema)
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomFieldsId = os
  .route({ method: 'GET', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomFieldsId = os
  .route({ method: 'PUT', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'choices?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).array(),
      )
        .or('null')
        .describe('Comma-separated list of available choices (for selection fields)'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'data_type?': type('string'),
      'default?': type(type({}))
        .or('null')
        .describe(
          'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
        ),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'filter_logic?': type("'disabled' | 'loose' | 'exact'").describe(
        'Loose matches any instance of a given string; exact matches the entire field.',
      ),
      'group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Custom fields within the same group will be displayed together'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          "Name of the field as displayed to users (if not provided, the field's name will be used)",
        ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .and(/^[a-z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Internal field name'),
      'object_type?': type('string'),
      'required?': type('boolean').describe(
        'If true, this field is required when creating new objects or editing an existing object.',
      ),
      'search_weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
      ),
      'type?': type(
        "'text' | 'longtext' | 'integer' | 'decimal' | 'boolean' | 'date' | 'url' | 'json' | 'select' | 'multiselect' | 'object' | 'multiobject'",
      ).describe('The type of data this custom field holds'),
      'ui_visibility?': type("'read-write' | 'read-only' | 'hidden'").describe(
        'Specifies the visibility of custom field in the UI',
      ),
      'url?': type('string.url'),
      'validation_maximum?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Maximum allowed value (for numeric fields)'),
      'validation_minimum?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Minimum allowed value (for numeric fields)'),
      'validation_regex?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
        ),
      'weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
        'Fields with higher weights appear lower in a form.',
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasCustomFieldsId = os
  .route({
    method: 'DELETE',
    path: '/extras/custom-fields/{id}/',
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

export const patchExtrasCustomFieldsId = os
  .route({ method: 'PATCH', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'choices?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).array(),
      )
        .or('null')
        .describe('Comma-separated list of available choices (for selection fields)'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'data_type?': type('string'),
      'default?': type(type({}))
        .or('null')
        .describe(
          'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
        ),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'filter_logic?': type("'disabled' | 'loose' | 'exact'").describe(
        'Loose matches any instance of a given string; exact matches the entire field.',
      ),
      'group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Custom fields within the same group will be displayed together'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          "Name of the field as displayed to users (if not provided, the field's name will be used)",
        ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .and(/^[a-z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Internal field name'),
      'object_type?': type('string'),
      'required?': type('boolean').describe(
        'If true, this field is required when creating new objects or editing an existing object.',
      ),
      'search_weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
      ),
      'type?': type(
        "'text' | 'longtext' | 'integer' | 'decimal' | 'boolean' | 'date' | 'url' | 'json' | 'select' | 'multiselect' | 'object' | 'multiobject'",
      ).describe('The type of data this custom field holds'),
      'ui_visibility?': type("'read-write' | 'read-only' | 'hidden'").describe(
        'Specifies the visibility of custom field in the UI',
      ),
      'url?': type('string.url'),
      'validation_maximum?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Maximum allowed value (for numeric fields)'),
      'validation_minimum?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Minimum allowed value (for numeric fields)'),
      'validation_regex?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
        ),
      'weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
        'Fields with higher weights appear lower in a form.',
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomLinks = os
  .route({ method: 'GET', path: '/extras/custom-links/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'content_types?': type('string'),
      'name?': type('string'),
      'enabled?': type('string'),
      'link_text?': type('string'),
      'link_url?': type('string'),
      'weight?': type('string'),
      'group_name?': type('string'),
      'new_window?': type('string'),
      'q?': type('string'),
      'content_type_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'content_types__n?': type('string'),
      'content_types__ic?': type('string'),
      'content_types__nic?': type('string'),
      'content_types__iew?': type('string'),
      'content_types__niew?': type('string'),
      'content_types__isw?': type('string'),
      'content_types__nisw?': type('string'),
      'content_types__ie?': type('string'),
      'content_types__nie?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'link_text__n?': type('string'),
      'link_text__ic?': type('string'),
      'link_text__nic?': type('string'),
      'link_text__iew?': type('string'),
      'link_text__niew?': type('string'),
      'link_text__isw?': type('string'),
      'link_text__nisw?': type('string'),
      'link_text__ie?': type('string'),
      'link_text__nie?': type('string'),
      'link_url__n?': type('string'),
      'link_url__ic?': type('string'),
      'link_url__nic?': type('string'),
      'link_url__iew?': type('string'),
      'link_url__niew?': type('string'),
      'link_url__isw?': type('string'),
      'link_url__nisw?': type('string'),
      'link_url__ie?': type('string'),
      'link_url__nie?': type('string'),
      'weight__n?': type('string'),
      'weight__lte?': type('string'),
      'weight__lt?': type('string'),
      'weight__gte?': type('string'),
      'weight__gt?': type('string'),
      'group_name__n?': type('string'),
      'group_name__ic?': type('string'),
      'group_name__nic?': type('string'),
      'group_name__iew?': type('string'),
      'group_name__niew?': type('string'),
      'group_name__isw?': type('string'),
      'group_name__nisw?': type('string'),
      'group_name__ie?': type('string'),
      'group_name__nie?': type('string'),
      'group_name__empty?': type('string'),
      'content_type_id__n?': type('string'),
      'content_type_id__lte?': type('string'),
      'content_type_id__lt?': type('string'),
      'content_type_id__gte?': type('string'),
      'content_type_id__gt?': type('string'),
      'ordering?': type('string'),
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
      results: type(CustomLinkSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasCustomLinks = os
  .route({ method: 'POST', path: '/extras/custom-links/', tags: ['extras'], successStatus: 201 })
  .input(CustomLinkSchema)
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomLinks = os
  .route({ method: 'PUT', path: '/extras/custom-links/', tags: ['extras'] })
  .input(CustomLinkSchema)
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasCustomLinks = os
  .route({ method: 'DELETE', path: '/extras/custom-links/', tags: ['extras'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasCustomLinks = os
  .route({ method: 'PATCH', path: '/extras/custom-links/', tags: ['extras'] })
  .input(CustomLinkSchema)
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomLinksId = os
  .route({ method: 'GET', path: '/extras/custom-links/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomLinksId = os
  .route({ method: 'PUT', path: '/extras/custom-links/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'button_class?': type(
        "'outline-dark' | 'blue' | 'indigo' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'cyan' | 'gray' | 'black' | 'white' | 'ghost-dark'",
      ).describe('The class of the first link in a group will be used for the dropdown button'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Links with the same group will appear as a dropdown menu'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      link_text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Jinja2 template code for link text'),
      link_url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Jinja2 template code for link URL'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'new_window?': type('boolean').describe('Force link to open in a new window'),
      'url?': type('string.url'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasCustomLinksId = os
  .route({
    method: 'DELETE',
    path: '/extras/custom-links/{id}/',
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

export const patchExtrasCustomLinksId = os
  .route({ method: 'PATCH', path: '/extras/custom-links/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'button_class?': type(
        "'outline-dark' | 'blue' | 'indigo' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'cyan' | 'gray' | 'black' | 'white' | 'ghost-dark'",
      ).describe('The class of the first link in a group will be used for the dropdown button'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'group_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Links with the same group will appear as a dropdown menu'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      link_text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Jinja2 template code for link text'),
      link_url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Jinja2 template code for link URL'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'new_window?': type('boolean').describe('Force link to open in a new window'),
      'url?': type('string.url'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplates = os
  .route({ method: 'GET', path: '/extras/export-templates/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'content_types?': type('string'),
      'name?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'content_type_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'content_types__n?': type('string'),
      'content_types__ic?': type('string'),
      'content_types__nic?': type('string'),
      'content_types__iew?': type('string'),
      'content_types__niew?': type('string'),
      'content_types__isw?': type('string'),
      'content_types__nisw?': type('string'),
      'content_types__ie?': type('string'),
      'content_types__nie?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'content_type_id__n?': type('string'),
      'content_type_id__lte?': type('string'),
      'content_type_id__lt?': type('string'),
      'content_type_id__gte?': type('string'),
      'content_type_id__gt?': type('string'),
      'ordering?': type('string'),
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
  .input(ExportTemplateSchema)
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasExportTemplates = os
  .route({ method: 'PUT', path: '/extras/export-templates/', tags: ['extras'] })
  .input(ExportTemplateSchema)
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasExportTemplates = os
  .route({
    method: 'DELETE',
    path: '/extras/export-templates/',
    tags: ['extras'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasExportTemplates = os
  .route({ method: 'PATCH', path: '/extras/export-templates/', tags: ['extras'] })
  .input(ExportTemplateSchema)
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplatesId = os
  .route({ method: 'GET', path: '/extras/export-templates/{id}/', tags: ['extras'] })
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
      'as_attachment?': type('boolean').describe('Download file as attachment'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'file_extension?': type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe('Extension to append to the rendered filename'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mime_type?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Defaults to <code>text/plain</code>'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      template_code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        ),
      'url?': type('string.url'),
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
      'as_attachment?': type('boolean').describe('Download file as attachment'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'file_extension?': type('string')
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe('Extension to append to the rendered filename'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mime_type?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Defaults to <code>text/plain</code>'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      template_code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        ),
      'url?': type('string.url'),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachments = os
  .route({ method: 'GET', path: '/extras/image-attachments/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'content_type_id?': type('string'),
      'object_id?': type('string'),
      'name?': type('string'),
      'q?': type('string'),
      'created?': type('string'),
      'content_type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'content_type_id__n?': type('string'),
      'object_id__n?': type('string'),
      'object_id__lte?': type('string'),
      'object_id__lt?': type('string'),
      'object_id__gte?': type('string'),
      'object_id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'content_type__n?': type('string'),
      'ordering?': type('string'),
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

export const putExtrasImageAttachments = os
  .route({ method: 'PUT', path: '/extras/image-attachments/', tags: ['extras'] })
  .input(ImageAttachmentSchema)
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasImageAttachments = os
  .route({
    method: 'DELETE',
    path: '/extras/image-attachments/',
    tags: ['extras'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasImageAttachments = os
  .route({ method: 'PATCH', path: '/extras/image-attachments/', tags: ['extras'] })
  .input(ImageAttachmentSchema)
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachmentsId = os
  .route({ method: 'GET', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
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
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      'image?': type('string.url'),
      image_height: type('number.integer >= 0 & number.integer <= 32767'),
      image_width: type('number.integer >= 0 & number.integer <= 32767'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      'parent?': type({}),
      'url?': type('string.url'),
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
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      'image?': type('string.url'),
      image_height: type('number.integer >= 0 & number.integer <= 32767'),
      image_width: type('number.integer >= 0 & number.integer <= 32767'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
      object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      'parent?': type({}),
      'url?': type('string.url'),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasJobResults = os
  .route({
    method: 'GET',
    path: '/extras/job-results/',
    tags: ['extras'],
    description: 'Retrieve a list of job results',
  })
  .input(
    type({
      'id?': type('string'),
      'interval?': type('string'),
      'status?': type('string'),
      'user?': type('string'),
      'obj_type?': type('string'),
      'name?': type('string'),
      'q?': type('string'),
      'created?': type('string'),
      'created__before?': type('string'),
      'created__after?': type('string'),
      'scheduled?': type('string'),
      'scheduled__before?': type('string'),
      'scheduled__after?': type('string'),
      'started?': type('string'),
      'started__before?': type('string'),
      'started__after?': type('string'),
      'completed?': type('string'),
      'completed__before?': type('string'),
      'completed__after?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'interval__n?': type('string'),
      'interval__lte?': type('string'),
      'interval__lt?': type('string'),
      'interval__gte?': type('string'),
      'interval__gt?': type('string'),
      'status__n?': type('string'),
      'user__n?': type('string'),
      'obj_type__n?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'ordering?': type('string'),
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
      results: type(JobResultSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasJobResultsId = os
  .route({
    method: 'GET',
    path: '/extras/job-results/{id}/',
    tags: ['extras'],
    description: 'Retrieve a list of job results',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasJournalEntries = os
  .route({ method: 'GET', path: '/extras/journal-entries/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'assigned_object_type_id?': type('string'),
      'assigned_object_id?': type('string'),
      'created?': type('string'),
      'kind?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'assigned_object_type?': type('string'),
      'created_by_id?': type('string'),
      'created_by?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'assigned_object_type_id__n?': type('string'),
      'assigned_object_id__n?': type('string'),
      'assigned_object_id__lte?': type('string'),
      'assigned_object_id__lt?': type('string'),
      'assigned_object_id__gte?': type('string'),
      'assigned_object_id__gt?': type('string'),
      'kind__n?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'assigned_object_type__n?': type('string'),
      'created_by_id__n?': type('string'),
      'created_by__n?': type('string'),
      'ordering?': type('string'),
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
      results: type(JournalEntrySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasJournalEntries = os
  .route({ method: 'POST', path: '/extras/journal-entries/', tags: ['extras'], successStatus: 201 })
  .input(WritableJournalEntrySchema)
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasJournalEntries = os
  .route({ method: 'PUT', path: '/extras/journal-entries/', tags: ['extras'] })
  .input(WritableJournalEntrySchema)
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasJournalEntries = os
  .route({
    method: 'DELETE',
    path: '/extras/journal-entries/',
    tags: ['extras'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasJournalEntries = os
  .route({ method: 'PATCH', path: '/extras/journal-entries/', tags: ['extras'] })
  .input(WritableJournalEntrySchema)
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasJournalEntriesId = os
  .route({ method: 'GET', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasJournalEntriesId = os
  .route({ method: 'PUT', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'assigned_object?': type({}),
      assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      assigned_object_type: type('string'),
      comments: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'created_by?': type('number.integer | null'),
      'custom_fields?': type({}),
      'display?': type('string'),
      'kind?': type("'info' | 'success' | 'warning' | 'danger'"),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasJournalEntriesId = os
  .route({
    method: 'DELETE',
    path: '/extras/journal-entries/{id}/',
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

export const patchExtrasJournalEntriesId = os
  .route({ method: 'PATCH', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'assigned_object?': type({}),
      assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      assigned_object_type: type('string'),
      comments: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'created_by?': type('number.integer | null'),
      'custom_fields?': type({}),
      'display?': type('string'),
      'kind?': type("'info' | 'success' | 'warning' | 'danger'"),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(JournalEntrySchema)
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
      'changed_object_type_id?': type('string'),
      'changed_object_id?': type('string'),
      'object_repr?': type('string'),
      'q?': type('string'),
      'time?': type('string'),
      'changed_object_type?': type('string'),
      'user_id?': type('string'),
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
      'user_name__empty?': type('string'),
      'action__n?': type('string'),
      'changed_object_type_id__n?': type('string'),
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
      'object_repr__empty?': type('string'),
      'changed_object_type__n?': type('string'),
      'user_id__n?': type('string'),
      'ordering?': type('string'),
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
      'Run a Report identified as "<module>.<script>" and return the pending JobResult as the result',
    successStatus: 201,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasSavedFilters = os
  .route({ method: 'GET', path: '/extras/saved-filters/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'content_types?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'enabled?': type('string'),
      'shared?': type('string'),
      'weight?': type('string'),
      'q?': type('string'),
      'content_type_id?': type('string'),
      'user_id?': type('string'),
      'user?': type('string'),
      'usable?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'content_types__n?': type('string'),
      'content_types__ic?': type('string'),
      'content_types__nic?': type('string'),
      'content_types__iew?': type('string'),
      'content_types__niew?': type('string'),
      'content_types__isw?': type('string'),
      'content_types__nisw?': type('string'),
      'content_types__ie?': type('string'),
      'content_types__nie?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'weight__n?': type('string'),
      'weight__lte?': type('string'),
      'weight__lt?': type('string'),
      'weight__gte?': type('string'),
      'weight__gt?': type('string'),
      'content_type_id__n?': type('string'),
      'content_type_id__lte?': type('string'),
      'content_type_id__lt?': type('string'),
      'content_type_id__gte?': type('string'),
      'content_type_id__gt?': type('string'),
      'user_id__n?': type('string'),
      'user__n?': type('string'),
      'ordering?': type('string'),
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
      results: type(SavedFilterSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasSavedFilters = os
  .route({ method: 'POST', path: '/extras/saved-filters/', tags: ['extras'], successStatus: 201 })
  .input(SavedFilterSchema)
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasSavedFilters = os
  .route({ method: 'PUT', path: '/extras/saved-filters/', tags: ['extras'] })
  .input(SavedFilterSchema)
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasSavedFilters = os
  .route({ method: 'DELETE', path: '/extras/saved-filters/', tags: ['extras'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasSavedFilters = os
  .route({ method: 'PATCH', path: '/extras/saved-filters/', tags: ['extras'] })
  .input(SavedFilterSchema)
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasSavedFiltersId = os
  .route({ method: 'GET', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasSavedFiltersId = os
  .route({ method: 'PUT', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      parameters: type({}),
      'shared?': type('boolean'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'url?': type('string.url'),
      'user?': type('number.integer | null'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasSavedFiltersId = os
  .route({
    method: 'DELETE',
    path: '/extras/saved-filters/{id}/',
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

export const patchExtrasSavedFiltersId = os
  .route({ method: 'PATCH', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      parameters: type({}),
      'shared?': type('boolean'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'url?': type('string.url'),
      'user?': type('number.integer | null'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScripts = os
  .route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScriptsId = os
  .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTags = os
  .route({ method: 'GET', path: '/extras/tags/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'color?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'content_type?': type('string'),
      'content_type_id?': type('string'),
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
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'color__n?': type('string'),
      'color__ic?': type('string'),
      'color__nic?': type('string'),
      'color__iew?': type('string'),
      'color__niew?': type('string'),
      'color__isw?': type('string'),
      'color__nisw?': type('string'),
      'color__ie?': type('string'),
      'color__nie?': type('string'),
      'color__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'ordering?': type('string'),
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

export const putExtrasTags = os
  .route({ method: 'PUT', path: '/extras/tags/', tags: ['extras'] })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasTags = os
  .route({ method: 'DELETE', path: '/extras/tags/', tags: ['extras'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasTags = os
  .route({ method: 'PATCH', path: '/extras/tags/', tags: ['extras'] })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTagsId = os
  .route({ method: 'GET', path: '/extras/tags/{id}/', tags: ['extras'] })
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
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tagged_items?': type('number.integer'),
      'url?': type('string.url'),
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
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tagged_items?': type('number.integer'),
      'url?': type('string.url'),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasWebhooks = os
  .route({ method: 'GET', path: '/extras/webhooks/', tags: ['extras'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'type_create?': type('string'),
      'type_update?': type('string'),
      'type_delete?': type('string'),
      'payload_url?': type('string'),
      'enabled?': type('string'),
      'http_method?': type('string'),
      'http_content_type?': type('string'),
      'secret?': type('string'),
      'ssl_verification?': type('string'),
      'ca_file_path?': type('string'),
      'q?': type('string'),
      'content_type_id?': type('string'),
      'content_types?': type('string'),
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
      'name__empty?': type('string'),
      'payload_url__n?': type('string'),
      'payload_url__ic?': type('string'),
      'payload_url__nic?': type('string'),
      'payload_url__iew?': type('string'),
      'payload_url__niew?': type('string'),
      'payload_url__isw?': type('string'),
      'payload_url__nisw?': type('string'),
      'payload_url__ie?': type('string'),
      'payload_url__nie?': type('string'),
      'payload_url__empty?': type('string'),
      'http_method__n?': type('string'),
      'http_content_type__n?': type('string'),
      'http_content_type__ic?': type('string'),
      'http_content_type__nic?': type('string'),
      'http_content_type__iew?': type('string'),
      'http_content_type__niew?': type('string'),
      'http_content_type__isw?': type('string'),
      'http_content_type__nisw?': type('string'),
      'http_content_type__ie?': type('string'),
      'http_content_type__nie?': type('string'),
      'http_content_type__empty?': type('string'),
      'secret__n?': type('string'),
      'secret__ic?': type('string'),
      'secret__nic?': type('string'),
      'secret__iew?': type('string'),
      'secret__niew?': type('string'),
      'secret__isw?': type('string'),
      'secret__nisw?': type('string'),
      'secret__ie?': type('string'),
      'secret__nie?': type('string'),
      'secret__empty?': type('string'),
      'ca_file_path__n?': type('string'),
      'ca_file_path__ic?': type('string'),
      'ca_file_path__nic?': type('string'),
      'ca_file_path__iew?': type('string'),
      'ca_file_path__niew?': type('string'),
      'ca_file_path__isw?': type('string'),
      'ca_file_path__nisw?': type('string'),
      'ca_file_path__ie?': type('string'),
      'ca_file_path__nie?': type('string'),
      'ca_file_path__empty?': type('string'),
      'content_type_id__n?': type('string'),
      'content_type_id__lte?': type('string'),
      'content_type_id__lt?': type('string'),
      'content_type_id__gte?': type('string'),
      'content_type_id__gt?': type('string'),
      'content_types__n?': type('string'),
      'content_types__ic?': type('string'),
      'content_types__nic?': type('string'),
      'content_types__iew?': type('string'),
      'content_types__niew?': type('string'),
      'content_types__isw?': type('string'),
      'content_types__nisw?': type('string'),
      'content_types__ie?': type('string'),
      'content_types__nie?': type('string'),
      'ordering?': type('string'),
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
      results: type(WebhookSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasWebhooks = os
  .route({ method: 'POST', path: '/extras/webhooks/', tags: ['extras'], successStatus: 201 })
  .input(WebhookSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasWebhooks = os
  .route({ method: 'PUT', path: '/extras/webhooks/', tags: ['extras'] })
  .input(WebhookSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasWebhooks = os
  .route({ method: 'DELETE', path: '/extras/webhooks/', tags: ['extras'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasWebhooks = os
  .route({ method: 'PATCH', path: '/extras/webhooks/', tags: ['extras'] })
  .input(WebhookSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasWebhooksId = os
  .route({ method: 'GET', path: '/extras/webhooks/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasWebhooksId = os
  .route({ method: 'PUT', path: '/extras/webhooks/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'additional_headers?': type('string').describe(
        'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
      ),
      'body_template?': type('string').describe(
        'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
      ),
      'ca_file_path?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe(
          'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
        ),
      'conditions?': type(type({}))
        .or('null')
        .describe('A set of conditions which determine whether the webhook will be generated.'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'http_content_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
        ),
      'http_method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'"),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      payload_url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
        ),
      'secret?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
        ),
      'ssl_verification?': type('boolean').describe(
        'Enable SSL certificate verification. Disable with caution!',
      ),
      'type_create?': type('boolean').describe(
        'Call this webhook when a matching object is created.',
      ),
      'type_delete?': type('boolean').describe(
        'Call this webhook when a matching object is deleted.',
      ),
      'type_update?': type('boolean').describe(
        'Call this webhook when a matching object is updated.',
      ),
      'url?': type('string.url'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasWebhooksId = os
  .route({ method: 'DELETE', path: '/extras/webhooks/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasWebhooksId = os
  .route({ method: 'PATCH', path: '/extras/webhooks/{id}/', tags: ['extras'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'additional_headers?': type('string').describe(
        'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
      ),
      'body_template?': type('string').describe(
        'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
      ),
      'ca_file_path?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe(
          'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
        ),
      'conditions?': type(type({}))
        .or('null')
        .describe('A set of conditions which determine whether the webhook will be generated.'),
      content_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'http_content_type?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
        ),
      'http_method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'"),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      payload_url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
        ),
      'secret?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
        ),
      'ssl_verification?': type('boolean').describe(
        'Enable SSL certificate verification. Disable with caution!',
      ),
      'type_create?': type('boolean').describe(
        'Call this webhook when a matching object is created.',
      ),
      'type_delete?': type('boolean').describe(
        'Call this webhook when a matching object is deleted.',
      ),
      'type_update?': type('boolean').describe(
        'Call this webhook when a matching object is updated.',
      ),
      'url?': type('string.url'),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
