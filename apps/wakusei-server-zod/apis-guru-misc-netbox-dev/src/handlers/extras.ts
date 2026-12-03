import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      is_active: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      location_id: z.string().exactOptional(),
      location: z.string().exactOptional(),
      device_type_id: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      platform_id: z.string().exactOptional(),
      platform: z.string().exactOptional(),
      cluster_type_id: z.string().exactOptional(),
      cluster_type: z.string().exactOptional(),
      cluster_group_id: z.string().exactOptional(),
      cluster_group: z.string().exactOptional(),
      cluster_id: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      tag_id: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      location_id__n: z.string().exactOptional(),
      location__n: z.string().exactOptional(),
      device_type_id__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      platform_id__n: z.string().exactOptional(),
      platform__n: z.string().exactOptional(),
      cluster_type_id__n: z.string().exactOptional(),
      cluster_type__n: z.string().exactOptional(),
      cluster_group_id__n: z.string().exactOptional(),
      cluster_group__n: z.string().exactOptional(),
      cluster_id__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      tag_id__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ConfigContextSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasConfigContextsId = os
  .route({ method: 'PUT', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      cluster_types: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      clusters: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      data: z.object({}),
      description: z.string().max(200).exactOptional(),
      device_types: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      is_active: z.boolean().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      locations: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      name: z.string().min(1).max(100),
      platforms: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      regions: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      roles: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      site_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      sites: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z
        .array(z.string().regex(/^[-\w]+$/))
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenant_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenants: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasConfigContextsId = os
  .route({ method: 'PATCH', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      cluster_types: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      clusters: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      data: z.object({}),
      description: z.string().max(200).exactOptional(),
      device_types: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      is_active: z.boolean().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      locations: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      name: z.string().min(1).max(100),
      platforms: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      regions: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      roles: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      site_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      sites: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z
        .array(z.string().regex(/^[-\w]+$/))
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenant_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenants: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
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
    z.object({
      id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      app_label: z.string().exactOptional(),
      model: z.string().exactOptional(),
      q: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ContentTypeSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ContentTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomFields = os
  .route({ method: 'GET', path: '/extras/custom-fields/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      content_types: z.string().exactOptional(),
      name: z.string().exactOptional(),
      group_name: z.string().exactOptional(),
      required: z.string().exactOptional(),
      search_weight: z.string().exactOptional(),
      filter_logic: z.string().exactOptional(),
      ui_visibility: z.string().exactOptional(),
      weight: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      type: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      content_types__n: z.string().exactOptional(),
      content_types__ic: z.string().exactOptional(),
      content_types__nic: z.string().exactOptional(),
      content_types__iew: z.string().exactOptional(),
      content_types__niew: z.string().exactOptional(),
      content_types__isw: z.string().exactOptional(),
      content_types__nisw: z.string().exactOptional(),
      content_types__ie: z.string().exactOptional(),
      content_types__nie: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      group_name__n: z.string().exactOptional(),
      group_name__ic: z.string().exactOptional(),
      group_name__nic: z.string().exactOptional(),
      group_name__iew: z.string().exactOptional(),
      group_name__niew: z.string().exactOptional(),
      group_name__isw: z.string().exactOptional(),
      group_name__nisw: z.string().exactOptional(),
      group_name__ie: z.string().exactOptional(),
      group_name__nie: z.string().exactOptional(),
      group_name__empty: z.string().exactOptional(),
      search_weight__n: z.string().exactOptional(),
      search_weight__lte: z.string().exactOptional(),
      search_weight__lt: z.string().exactOptional(),
      search_weight__gte: z.string().exactOptional(),
      search_weight__gt: z.string().exactOptional(),
      filter_logic__n: z.string().exactOptional(),
      ui_visibility__n: z.string().exactOptional(),
      weight__n: z.string().exactOptional(),
      weight__lte: z.string().exactOptional(),
      weight__lt: z.string().exactOptional(),
      weight__gte: z.string().exactOptional(),
      weight__gt: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      content_type_id__n: z.string().exactOptional(),
      content_type_id__lte: z.string().exactOptional(),
      content_type_id__lt: z.string().exactOptional(),
      content_type_id__gte: z.string().exactOptional(),
      content_type_id__gt: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(CustomFieldSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomFieldsId = os
  .route({ method: 'PUT', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      choices: z
        .array(z.string().min(1).max(100))
        .nullable()
        .meta({ description: 'Comma-separated list of available choices (for selection fields)' })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      data_type: z.string().meta({ readOnly: true }).exactOptional(),
      default: z
        .object({})
        .nullable()
        .meta({
          description:
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
        })
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      filter_logic: z
        .enum(['disabled', 'loose', 'exact'])
        .meta({
          description:
            'Loose matches any instance of a given string; exact matches the entire field.',
        })
        .exactOptional(),
      group_name: z
        .string()
        .max(50)
        .meta({ description: 'Custom fields within the same group will be displayed together' })
        .exactOptional(),
      label: z
        .string()
        .max(50)
        .meta({
          description:
            "Name of the field as displayed to users (if not provided, the field's name will be used)",
        })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[a-z0-9_]+$/)
        .min(1)
        .max(50)
        .meta({ description: 'Internal field name' }),
      object_type: z.string().exactOptional(),
      required: z
        .boolean()
        .meta({
          description:
            'If true, this field is required when creating new objects or editing an existing object.',
        })
        .exactOptional(),
      search_weight: z
        .int()
        .min(0)
        .max(32767)
        .meta({
          description:
            'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
        })
        .exactOptional(),
      type: z
        .enum([
          'text',
          'longtext',
          'integer',
          'decimal',
          'boolean',
          'date',
          'url',
          'json',
          'select',
          'multiselect',
          'object',
          'multiobject',
        ])
        .meta({ description: 'The type of data this custom field holds' })
        .exactOptional(),
      ui_visibility: z
        .enum(['read-write', 'read-only', 'hidden'])
        .meta({ description: 'Specifies the visibility of custom field in the UI' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      validation_maximum: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Maximum allowed value (for numeric fields)' })
        .exactOptional(),
      validation_minimum: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Minimum allowed value (for numeric fields)' })
        .exactOptional(),
      validation_regex: z
        .string()
        .max(500)
        .meta({
          description:
            'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
        })
        .exactOptional(),
      weight: z
        .int()
        .min(0)
        .max(32767)
        .meta({ description: 'Fields with higher weights appear lower in a form.' })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasCustomFieldsId = os
  .route({ method: 'PATCH', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      choices: z
        .array(z.string().min(1).max(100))
        .nullable()
        .meta({ description: 'Comma-separated list of available choices (for selection fields)' })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      data_type: z.string().meta({ readOnly: true }).exactOptional(),
      default: z
        .object({})
        .nullable()
        .meta({
          description:
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
        })
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      filter_logic: z
        .enum(['disabled', 'loose', 'exact'])
        .meta({
          description:
            'Loose matches any instance of a given string; exact matches the entire field.',
        })
        .exactOptional(),
      group_name: z
        .string()
        .max(50)
        .meta({ description: 'Custom fields within the same group will be displayed together' })
        .exactOptional(),
      label: z
        .string()
        .max(50)
        .meta({
          description:
            "Name of the field as displayed to users (if not provided, the field's name will be used)",
        })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[a-z0-9_]+$/)
        .min(1)
        .max(50)
        .meta({ description: 'Internal field name' }),
      object_type: z.string().exactOptional(),
      required: z
        .boolean()
        .meta({
          description:
            'If true, this field is required when creating new objects or editing an existing object.',
        })
        .exactOptional(),
      search_weight: z
        .int()
        .min(0)
        .max(32767)
        .meta({
          description:
            'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
        })
        .exactOptional(),
      type: z
        .enum([
          'text',
          'longtext',
          'integer',
          'decimal',
          'boolean',
          'date',
          'url',
          'json',
          'select',
          'multiselect',
          'object',
          'multiobject',
        ])
        .meta({ description: 'The type of data this custom field holds' })
        .exactOptional(),
      ui_visibility: z
        .enum(['read-write', 'read-only', 'hidden'])
        .meta({ description: 'Specifies the visibility of custom field in the UI' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      validation_maximum: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Maximum allowed value (for numeric fields)' })
        .exactOptional(),
      validation_minimum: z
        .int()
        .min(-2147483648)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Minimum allowed value (for numeric fields)' })
        .exactOptional(),
      validation_regex: z
        .string()
        .max(500)
        .meta({
          description:
            'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
        })
        .exactOptional(),
      weight: z
        .int()
        .min(0)
        .max(32767)
        .meta({ description: 'Fields with higher weights appear lower in a form.' })
        .exactOptional(),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomLinks = os
  .route({ method: 'GET', path: '/extras/custom-links/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      content_types: z.string().exactOptional(),
      name: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      link_text: z.string().exactOptional(),
      link_url: z.string().exactOptional(),
      weight: z.string().exactOptional(),
      group_name: z.string().exactOptional(),
      new_window: z.string().exactOptional(),
      q: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      content_types__n: z.string().exactOptional(),
      content_types__ic: z.string().exactOptional(),
      content_types__nic: z.string().exactOptional(),
      content_types__iew: z.string().exactOptional(),
      content_types__niew: z.string().exactOptional(),
      content_types__isw: z.string().exactOptional(),
      content_types__nisw: z.string().exactOptional(),
      content_types__ie: z.string().exactOptional(),
      content_types__nie: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      link_text__n: z.string().exactOptional(),
      link_text__ic: z.string().exactOptional(),
      link_text__nic: z.string().exactOptional(),
      link_text__iew: z.string().exactOptional(),
      link_text__niew: z.string().exactOptional(),
      link_text__isw: z.string().exactOptional(),
      link_text__nisw: z.string().exactOptional(),
      link_text__ie: z.string().exactOptional(),
      link_text__nie: z.string().exactOptional(),
      link_url__n: z.string().exactOptional(),
      link_url__ic: z.string().exactOptional(),
      link_url__nic: z.string().exactOptional(),
      link_url__iew: z.string().exactOptional(),
      link_url__niew: z.string().exactOptional(),
      link_url__isw: z.string().exactOptional(),
      link_url__nisw: z.string().exactOptional(),
      link_url__ie: z.string().exactOptional(),
      link_url__nie: z.string().exactOptional(),
      weight__n: z.string().exactOptional(),
      weight__lte: z.string().exactOptional(),
      weight__lt: z.string().exactOptional(),
      weight__gte: z.string().exactOptional(),
      weight__gt: z.string().exactOptional(),
      group_name__n: z.string().exactOptional(),
      group_name__ic: z.string().exactOptional(),
      group_name__nic: z.string().exactOptional(),
      group_name__iew: z.string().exactOptional(),
      group_name__niew: z.string().exactOptional(),
      group_name__isw: z.string().exactOptional(),
      group_name__nisw: z.string().exactOptional(),
      group_name__ie: z.string().exactOptional(),
      group_name__nie: z.string().exactOptional(),
      group_name__empty: z.string().exactOptional(),
      content_type_id__n: z.string().exactOptional(),
      content_type_id__lte: z.string().exactOptional(),
      content_type_id__lt: z.string().exactOptional(),
      content_type_id__gte: z.string().exactOptional(),
      content_type_id__gt: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(CustomLinkSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomLinksId = os
  .route({ method: 'PUT', path: '/extras/custom-links/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      button_class: z
        .enum([
          'outline-dark',
          'blue',
          'indigo',
          'purple',
          'pink',
          'red',
          'orange',
          'yellow',
          'green',
          'teal',
          'cyan',
          'gray',
          'black',
          'white',
          'ghost-dark',
        ])
        .meta({
          description:
            'The class of the first link in a group will be used for the dropdown button',
        })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      group_name: z
        .string()
        .max(50)
        .meta({ description: 'Links with the same group will appear as a dropdown menu' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_text: z.string().min(1).meta({ description: 'Jinja2 template code for link text' }),
      link_url: z.string().min(1).meta({ description: 'Jinja2 template code for link URL' }),
      name: z.string().min(1).max(100),
      new_window: z
        .boolean()
        .meta({ description: 'Force link to open in a new window' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasCustomLinksId = os
  .route({ method: 'PATCH', path: '/extras/custom-links/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      button_class: z
        .enum([
          'outline-dark',
          'blue',
          'indigo',
          'purple',
          'pink',
          'red',
          'orange',
          'yellow',
          'green',
          'teal',
          'cyan',
          'gray',
          'black',
          'white',
          'ghost-dark',
        ])
        .meta({
          description:
            'The class of the first link in a group will be used for the dropdown button',
        })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      group_name: z
        .string()
        .max(50)
        .meta({ description: 'Links with the same group will appear as a dropdown menu' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_text: z.string().min(1).meta({ description: 'Jinja2 template code for link text' }),
      link_url: z.string().min(1).meta({ description: 'Jinja2 template code for link URL' }),
      name: z.string().min(1).max(100),
      new_window: z
        .boolean()
        .meta({ description: 'Force link to open in a new window' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplates = os
  .route({ method: 'GET', path: '/extras/export-templates/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      content_types: z.string().exactOptional(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      content_types__n: z.string().exactOptional(),
      content_types__ic: z.string().exactOptional(),
      content_types__nic: z.string().exactOptional(),
      content_types__iew: z.string().exactOptional(),
      content_types__niew: z.string().exactOptional(),
      content_types__isw: z.string().exactOptional(),
      content_types__nisw: z.string().exactOptional(),
      content_types__ie: z.string().exactOptional(),
      content_types__nie: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      content_type_id__n: z.string().exactOptional(),
      content_type_id__lte: z.string().exactOptional(),
      content_type_id__lt: z.string().exactOptional(),
      content_type_id__gte: z.string().exactOptional(),
      content_type_id__gt: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ExportTemplateSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasExportTemplatesId = os
  .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      as_attachment: z
        .boolean()
        .meta({ description: 'Download file as attachment' })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      file_extension: z
        .string()
        .max(15)
        .meta({ description: 'Extension to append to the rendered filename' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mime_type: z
        .string()
        .max(50)
        .meta({ description: 'Defaults to <code>text/plain</code>' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      template_code: z
        .string()
        .min(1)
        .meta({
          description:
            'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        }),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasExportTemplatesId = os
  .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      as_attachment: z
        .boolean()
        .meta({ description: 'Download file as attachment' })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      file_extension: z
        .string()
        .max(15)
        .meta({ description: 'Extension to append to the rendered filename' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mime_type: z
        .string()
        .max(50)
        .meta({ description: 'Defaults to <code>text/plain</code>' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      template_code: z
        .string()
        .min(1)
        .meta({
          description:
            'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        }),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachments = os
  .route({ method: 'GET', path: '/extras/image-attachments/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      object_id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      q: z.string().exactOptional(),
      created: z.string().exactOptional(),
      content_type: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      content_type_id__n: z.string().exactOptional(),
      object_id__n: z.string().exactOptional(),
      object_id__lte: z.string().exactOptional(),
      object_id__lt: z.string().exactOptional(),
      object_id__gte: z.string().exactOptional(),
      object_id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      content_type__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ImageAttachmentSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasImageAttachmentsId = os
  .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_type: z.string(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      image: z.url().meta({ readOnly: true }).exactOptional(),
      image_height: z.int().min(0).max(32767),
      image_width: z.int().min(0).max(32767),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().max(50).exactOptional(),
      object_id: z.int().min(0).max(9223372036854776000),
      parent: z.object({}).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasImageAttachmentsId = os
  .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_type: z.string(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      image: z.url().meta({ readOnly: true }).exactOptional(),
      image_height: z.int().min(0).max(32767),
      image_width: z.int().min(0).max(32767),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().max(50).exactOptional(),
      object_id: z.int().min(0).max(9223372036854776000),
      parent: z.object({}).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      interval: z.string().exactOptional(),
      status: z.string().exactOptional(),
      user: z.string().exactOptional(),
      obj_type: z.string().exactOptional(),
      name: z.string().exactOptional(),
      q: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__before: z.string().exactOptional(),
      created__after: z.string().exactOptional(),
      scheduled: z.string().exactOptional(),
      scheduled__before: z.string().exactOptional(),
      scheduled__after: z.string().exactOptional(),
      started: z.string().exactOptional(),
      started__before: z.string().exactOptional(),
      started__after: z.string().exactOptional(),
      completed: z.string().exactOptional(),
      completed__before: z.string().exactOptional(),
      completed__after: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      interval__n: z.string().exactOptional(),
      interval__lte: z.string().exactOptional(),
      interval__lt: z.string().exactOptional(),
      interval__gte: z.string().exactOptional(),
      interval__gt: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      obj_type__n: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(JobResultSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasJournalEntries = os
  .route({ method: 'GET', path: '/extras/journal-entries/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      assigned_object_type_id: z.string().exactOptional(),
      assigned_object_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      kind: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      assigned_object_type: z.string().exactOptional(),
      created_by_id: z.string().exactOptional(),
      created_by: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      assigned_object_type_id__n: z.string().exactOptional(),
      assigned_object_id__n: z.string().exactOptional(),
      assigned_object_id__lte: z.string().exactOptional(),
      assigned_object_id__lt: z.string().exactOptional(),
      assigned_object_id__gte: z.string().exactOptional(),
      assigned_object_id__gt: z.string().exactOptional(),
      kind__n: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      assigned_object_type__n: z.string().exactOptional(),
      created_by_id__n: z.string().exactOptional(),
      created_by__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(JournalEntrySchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasJournalEntriesId = os
  .route({ method: 'PUT', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
      assigned_object_id: z.int().min(0).max(9223372036854776000),
      assigned_object_type: z.string(),
      comments: z.string().min(1),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      created_by: z.int().nullable().exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      kind: z.enum(['info', 'success', 'warning', 'danger']).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasJournalEntriesId = os
  .route({ method: 'PATCH', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
      assigned_object_id: z.int().min(0).max(9223372036854776000),
      assigned_object_type: z.string(),
      comments: z.string().min(1),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      created_by: z.int().nullable().exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      kind: z.enum(['info', 'success', 'warning', 'danger']).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      user: z.string().exactOptional(),
      user_name: z.string().exactOptional(),
      request_id: z.string().exactOptional(),
      action: z.string().exactOptional(),
      changed_object_type_id: z.string().exactOptional(),
      changed_object_id: z.string().exactOptional(),
      object_repr: z.string().exactOptional(),
      q: z.string().exactOptional(),
      time: z.string().exactOptional(),
      changed_object_type: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      user_name__n: z.string().exactOptional(),
      user_name__ic: z.string().exactOptional(),
      user_name__nic: z.string().exactOptional(),
      user_name__iew: z.string().exactOptional(),
      user_name__niew: z.string().exactOptional(),
      user_name__isw: z.string().exactOptional(),
      user_name__nisw: z.string().exactOptional(),
      user_name__ie: z.string().exactOptional(),
      user_name__nie: z.string().exactOptional(),
      user_name__empty: z.string().exactOptional(),
      action__n: z.string().exactOptional(),
      changed_object_type_id__n: z.string().exactOptional(),
      changed_object_id__n: z.string().exactOptional(),
      changed_object_id__lte: z.string().exactOptional(),
      changed_object_id__lt: z.string().exactOptional(),
      changed_object_id__gte: z.string().exactOptional(),
      changed_object_id__gt: z.string().exactOptional(),
      object_repr__n: z.string().exactOptional(),
      object_repr__ic: z.string().exactOptional(),
      object_repr__nic: z.string().exactOptional(),
      object_repr__iew: z.string().exactOptional(),
      object_repr__niew: z.string().exactOptional(),
      object_repr__isw: z.string().exactOptional(),
      object_repr__nisw: z.string().exactOptional(),
      object_repr__ie: z.string().exactOptional(),
      object_repr__nie: z.string().exactOptional(),
      object_repr__empty: z.string().exactOptional(),
      changed_object_type__n: z.string().exactOptional(),
      user_id__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ObjectChangeSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasSavedFilters = os
  .route({ method: 'GET', path: '/extras/saved-filters/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      content_types: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      shared: z.string().exactOptional(),
      weight: z.string().exactOptional(),
      q: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      user: z.string().exactOptional(),
      usable: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      content_types__n: z.string().exactOptional(),
      content_types__ic: z.string().exactOptional(),
      content_types__nic: z.string().exactOptional(),
      content_types__iew: z.string().exactOptional(),
      content_types__niew: z.string().exactOptional(),
      content_types__isw: z.string().exactOptional(),
      content_types__nisw: z.string().exactOptional(),
      content_types__ie: z.string().exactOptional(),
      content_types__nie: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      weight__n: z.string().exactOptional(),
      weight__lte: z.string().exactOptional(),
      weight__lt: z.string().exactOptional(),
      weight__gte: z.string().exactOptional(),
      weight__gt: z.string().exactOptional(),
      content_type_id__n: z.string().exactOptional(),
      content_type_id__lte: z.string().exactOptional(),
      content_type_id__lt: z.string().exactOptional(),
      content_type_id__gte: z.string().exactOptional(),
      content_type_id__gt: z.string().exactOptional(),
      user_id__n: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(SavedFilterSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasSavedFiltersId = os
  .route({ method: 'PUT', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parameters: z.object({}),
      shared: z.boolean().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user: z.int().nullable().exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasSavedFiltersId = os
  .route({ method: 'PATCH', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parameters: z.object({}),
      shared: z.boolean().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user: z.int().nullable().exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScripts = os
  .route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScriptsId = os
  .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTags = os
  .route({ method: 'GET', path: '/extras/tags/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      color: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      content_type: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      color__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(TagSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasTagsId = os
  .route({ method: 'PUT', path: '/extras/tags/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z.string().min(1).max(100),
      tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasTagsId = os
  .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasTagsId = os
  .route({ method: 'PATCH', path: '/extras/tags/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z.string().min(1).max(100),
      tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasWebhooks = os
  .route({ method: 'GET', path: '/extras/webhooks/', tags: ['extras'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type_create: z.string().exactOptional(),
      type_update: z.string().exactOptional(),
      type_delete: z.string().exactOptional(),
      payload_url: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      http_method: z.string().exactOptional(),
      http_content_type: z.string().exactOptional(),
      secret: z.string().exactOptional(),
      ssl_verification: z.string().exactOptional(),
      ca_file_path: z.string().exactOptional(),
      q: z.string().exactOptional(),
      content_type_id: z.string().exactOptional(),
      content_types: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      payload_url__n: z.string().exactOptional(),
      payload_url__ic: z.string().exactOptional(),
      payload_url__nic: z.string().exactOptional(),
      payload_url__iew: z.string().exactOptional(),
      payload_url__niew: z.string().exactOptional(),
      payload_url__isw: z.string().exactOptional(),
      payload_url__nisw: z.string().exactOptional(),
      payload_url__ie: z.string().exactOptional(),
      payload_url__nie: z.string().exactOptional(),
      payload_url__empty: z.string().exactOptional(),
      http_method__n: z.string().exactOptional(),
      http_content_type__n: z.string().exactOptional(),
      http_content_type__ic: z.string().exactOptional(),
      http_content_type__nic: z.string().exactOptional(),
      http_content_type__iew: z.string().exactOptional(),
      http_content_type__niew: z.string().exactOptional(),
      http_content_type__isw: z.string().exactOptional(),
      http_content_type__nisw: z.string().exactOptional(),
      http_content_type__ie: z.string().exactOptional(),
      http_content_type__nie: z.string().exactOptional(),
      http_content_type__empty: z.string().exactOptional(),
      secret__n: z.string().exactOptional(),
      secret__ic: z.string().exactOptional(),
      secret__nic: z.string().exactOptional(),
      secret__iew: z.string().exactOptional(),
      secret__niew: z.string().exactOptional(),
      secret__isw: z.string().exactOptional(),
      secret__nisw: z.string().exactOptional(),
      secret__ie: z.string().exactOptional(),
      secret__nie: z.string().exactOptional(),
      secret__empty: z.string().exactOptional(),
      ca_file_path__n: z.string().exactOptional(),
      ca_file_path__ic: z.string().exactOptional(),
      ca_file_path__nic: z.string().exactOptional(),
      ca_file_path__iew: z.string().exactOptional(),
      ca_file_path__niew: z.string().exactOptional(),
      ca_file_path__isw: z.string().exactOptional(),
      ca_file_path__nisw: z.string().exactOptional(),
      ca_file_path__ie: z.string().exactOptional(),
      ca_file_path__nie: z.string().exactOptional(),
      ca_file_path__empty: z.string().exactOptional(),
      content_type_id__n: z.string().exactOptional(),
      content_type_id__lte: z.string().exactOptional(),
      content_type_id__lt: z.string().exactOptional(),
      content_type_id__gte: z.string().exactOptional(),
      content_type_id__gt: z.string().exactOptional(),
      content_types__n: z.string().exactOptional(),
      content_types__ic: z.string().exactOptional(),
      content_types__nic: z.string().exactOptional(),
      content_types__iew: z.string().exactOptional(),
      content_types__niew: z.string().exactOptional(),
      content_types__isw: z.string().exactOptional(),
      content_types__nisw: z.string().exactOptional(),
      content_types__ie: z.string().exactOptional(),
      content_types__nie: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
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
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(WebhookSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasWebhooksId = os
  .route({ method: 'PUT', path: '/extras/webhooks/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      additional_headers: z
        .string()
        .meta({
          description:
            'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
        })
        .exactOptional(),
      body_template: z
        .string()
        .meta({
          description:
            'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
        })
        .exactOptional(),
      ca_file_path: z
        .string()
        .max(4096)
        .nullable()
        .meta({
          description:
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
        })
        .exactOptional(),
      conditions: z
        .object({})
        .nullable()
        .meta({
          description: 'A set of conditions which determine whether the webhook will be generated.',
        })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      http_content_type: z
        .string()
        .min(1)
        .max(100)
        .meta({
          description:
            'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
        })
        .exactOptional(),
      http_method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(150),
      payload_url: z
        .string()
        .min(1)
        .max(500)
        .meta({
          description:
            'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
        }),
      secret: z
        .string()
        .max(255)
        .meta({
          description:
            "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
        })
        .exactOptional(),
      ssl_verification: z
        .boolean()
        .meta({ description: 'Enable SSL certificate verification. Disable with caution!' })
        .exactOptional(),
      type_create: z
        .boolean()
        .meta({ description: 'Call this webhook when a matching object is created.' })
        .exactOptional(),
      type_delete: z
        .boolean()
        .meta({ description: 'Call this webhook when a matching object is deleted.' })
        .exactOptional(),
      type_update: z
        .boolean()
        .meta({ description: 'Call this webhook when a matching object is updated.' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasWebhooksId = os
  .route({ method: 'DELETE', path: '/extras/webhooks/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasWebhooksId = os
  .route({ method: 'PATCH', path: '/extras/webhooks/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      additional_headers: z
        .string()
        .meta({
          description:
            'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
        })
        .exactOptional(),
      body_template: z
        .string()
        .meta({
          description:
            'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
        })
        .exactOptional(),
      ca_file_path: z
        .string()
        .max(4096)
        .nullable()
        .meta({
          description:
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
        })
        .exactOptional(),
      conditions: z
        .object({})
        .nullable()
        .meta({
          description: 'A set of conditions which determine whether the webhook will be generated.',
        })
        .exactOptional(),
      content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      http_content_type: z
        .string()
        .min(1)
        .max(100)
        .meta({
          description:
            'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
        })
        .exactOptional(),
      http_method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(150),
      payload_url: z
        .string()
        .min(1)
        .max(500)
        .meta({
          description:
            'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
        }),
      secret: z
        .string()
        .max(255)
        .meta({
          description:
            "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
        })
        .exactOptional(),
      ssl_verification: z
        .boolean()
        .meta({ description: 'Enable SSL certificate verification. Disable with caution!' })
        .exactOptional(),
      type_create: z
        .boolean()
        .meta({ description: 'Call this webhook when a matching object is created.' })
        .exactOptional(),
      type_delete: z
        .boolean()
        .meta({ description: 'Call this webhook when a matching object is deleted.' })
        .exactOptional(),
      type_update: z
        .boolean()
        .meta({ description: 'Call this webhook when a matching object is updated.' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
