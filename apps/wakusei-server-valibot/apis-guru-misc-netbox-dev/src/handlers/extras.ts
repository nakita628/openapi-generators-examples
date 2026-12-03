import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      is_active: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      location_id: v.optional(v.string()),
      location: v.optional(v.string()),
      device_type_id: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      platform_id: v.optional(v.string()),
      platform: v.optional(v.string()),
      cluster_type_id: v.optional(v.string()),
      cluster_type: v.optional(v.string()),
      cluster_group_id: v.optional(v.string()),
      cluster_group: v.optional(v.string()),
      cluster_id: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      tag_id: v.optional(v.string()),
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      location_id__n: v.optional(v.string()),
      location__n: v.optional(v.string()),
      device_type_id__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      platform_id__n: v.optional(v.string()),
      platform__n: v.optional(v.string()),
      cluster_type_id__n: v.optional(v.string()),
      cluster_type__n: v.optional(v.string()),
      cluster_group_id__n: v.optional(v.string()),
      cluster_group__n: v.optional(v.string()),
      cluster_id__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      tag_id__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ConfigContextSchema),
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
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasConfigContextsId = os
  .route({ method: 'PUT', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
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
      cluster_groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      cluster_types: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      clusters: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      data: v.object({}),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device_types: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_active: v.optional(v.boolean()),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      locations: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      platforms: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      regions: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      site_groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      sites: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[-\w]+$/))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tenant_groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tenants: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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

export const patchExtrasConfigContextsId = os
  .route({ method: 'PATCH', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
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
      cluster_groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      cluster_types: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      clusters: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      data: v.object({}),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device_types: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_active: v.optional(v.boolean()),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      locations: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      platforms: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      regions: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      site_groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      sites: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[-\w]+$/))),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tenant_groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tenants: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      app_label: v.optional(v.string()),
      model: v.optional(v.string()),
      q: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ContentTypeSchema),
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
  .output(ContentTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomFields = os
  .route({ method: 'GET', path: '/extras/custom-fields/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      content_types: v.optional(v.string()),
      name: v.optional(v.string()),
      group_name: v.optional(v.string()),
      required: v.optional(v.string()),
      search_weight: v.optional(v.string()),
      filter_logic: v.optional(v.string()),
      ui_visibility: v.optional(v.string()),
      weight: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      type: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      content_types__n: v.optional(v.string()),
      content_types__ic: v.optional(v.string()),
      content_types__nic: v.optional(v.string()),
      content_types__iew: v.optional(v.string()),
      content_types__niew: v.optional(v.string()),
      content_types__isw: v.optional(v.string()),
      content_types__nisw: v.optional(v.string()),
      content_types__ie: v.optional(v.string()),
      content_types__nie: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      group_name__n: v.optional(v.string()),
      group_name__ic: v.optional(v.string()),
      group_name__nic: v.optional(v.string()),
      group_name__iew: v.optional(v.string()),
      group_name__niew: v.optional(v.string()),
      group_name__isw: v.optional(v.string()),
      group_name__nisw: v.optional(v.string()),
      group_name__ie: v.optional(v.string()),
      group_name__nie: v.optional(v.string()),
      group_name__empty: v.optional(v.string()),
      search_weight__n: v.optional(v.string()),
      search_weight__lte: v.optional(v.string()),
      search_weight__lt: v.optional(v.string()),
      search_weight__gte: v.optional(v.string()),
      search_weight__gt: v.optional(v.string()),
      filter_logic__n: v.optional(v.string()),
      ui_visibility__n: v.optional(v.string()),
      weight__n: v.optional(v.string()),
      weight__lte: v.optional(v.string()),
      weight__lt: v.optional(v.string()),
      weight__gte: v.optional(v.string()),
      weight__gt: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      type__n: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      content_type_id__lte: v.optional(v.string()),
      content_type_id__lt: v.optional(v.string()),
      content_type_id__gte: v.optional(v.string()),
      content_type_id__gt: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(CustomFieldSchema),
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
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomFieldsId = os
  .route({ method: 'PUT', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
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
      choices: v.optional(
        v.pipe(
          v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
          v.description('Comma-separated list of available choices (for selection fields)'),
        ),
      ),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      data_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      default: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          ),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      filter_logic: v.optional(
        v.pipe(
          v.picklist(['disabled', 'loose', 'exact']),
          v.description(
            'Loose matches any instance of a given string; exact matches the entire field.',
          ),
        ),
      ),
      group_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Custom fields within the same group will be displayed together'),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            "Name of the field as displayed to users (if not provided, the field's name will be used)",
          ),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Internal field name'),
      ),
      object_type: v.optional(v.string()),
      required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, this field is required when creating new objects or editing an existing object.',
          ),
        ),
      ),
      search_weight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
          v.description(
            'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of data this custom field holds'),
        ),
      ),
      ui_visibility: v.optional(
        v.pipe(
          v.picklist(['read-write', 'read-only', 'hidden']),
          v.description('Specifies the visibility of custom field in the UI'),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      validation_maximum: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Maximum allowed value (for numeric fields)'),
        ),
      ),
      validation_minimum: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Minimum allowed value (for numeric fields)'),
        ),
      ),
      validation_regex: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
          ),
        ),
      ),
      weight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
          v.description('Fields with higher weights appear lower in a form.'),
        ),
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

export const patchExtrasCustomFieldsId = os
  .route({ method: 'PATCH', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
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
      choices: v.optional(
        v.pipe(
          v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
          v.description('Comma-separated list of available choices (for selection fields)'),
        ),
      ),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      data_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      default: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          ),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      filter_logic: v.optional(
        v.pipe(
          v.picklist(['disabled', 'loose', 'exact']),
          v.description(
            'Loose matches any instance of a given string; exact matches the entire field.',
          ),
        ),
      ),
      group_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Custom fields within the same group will be displayed together'),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            "Name of the field as displayed to users (if not provided, the field's name will be used)",
          ),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description('Internal field name'),
      ),
      object_type: v.optional(v.string()),
      required: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, this field is required when creating new objects or editing an existing object.',
          ),
        ),
      ),
      search_weight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
          v.description(
            'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of data this custom field holds'),
        ),
      ),
      ui_visibility: v.optional(
        v.pipe(
          v.picklist(['read-write', 'read-only', 'hidden']),
          v.description('Specifies the visibility of custom field in the UI'),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      validation_maximum: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Maximum allowed value (for numeric fields)'),
        ),
      ),
      validation_minimum: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description('Minimum allowed value (for numeric fields)'),
        ),
      ),
      validation_regex: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
          ),
        ),
      ),
      weight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
          v.description('Fields with higher weights appear lower in a form.'),
        ),
      ),
    }),
  )
  .output(CustomFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomLinks = os
  .route({ method: 'GET', path: '/extras/custom-links/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      content_types: v.optional(v.string()),
      name: v.optional(v.string()),
      enabled: v.optional(v.string()),
      link_text: v.optional(v.string()),
      link_url: v.optional(v.string()),
      weight: v.optional(v.string()),
      group_name: v.optional(v.string()),
      new_window: v.optional(v.string()),
      q: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      content_types__n: v.optional(v.string()),
      content_types__ic: v.optional(v.string()),
      content_types__nic: v.optional(v.string()),
      content_types__iew: v.optional(v.string()),
      content_types__niew: v.optional(v.string()),
      content_types__isw: v.optional(v.string()),
      content_types__nisw: v.optional(v.string()),
      content_types__ie: v.optional(v.string()),
      content_types__nie: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      link_text__n: v.optional(v.string()),
      link_text__ic: v.optional(v.string()),
      link_text__nic: v.optional(v.string()),
      link_text__iew: v.optional(v.string()),
      link_text__niew: v.optional(v.string()),
      link_text__isw: v.optional(v.string()),
      link_text__nisw: v.optional(v.string()),
      link_text__ie: v.optional(v.string()),
      link_text__nie: v.optional(v.string()),
      link_url__n: v.optional(v.string()),
      link_url__ic: v.optional(v.string()),
      link_url__nic: v.optional(v.string()),
      link_url__iew: v.optional(v.string()),
      link_url__niew: v.optional(v.string()),
      link_url__isw: v.optional(v.string()),
      link_url__nisw: v.optional(v.string()),
      link_url__ie: v.optional(v.string()),
      link_url__nie: v.optional(v.string()),
      weight__n: v.optional(v.string()),
      weight__lte: v.optional(v.string()),
      weight__lt: v.optional(v.string()),
      weight__gte: v.optional(v.string()),
      weight__gt: v.optional(v.string()),
      group_name__n: v.optional(v.string()),
      group_name__ic: v.optional(v.string()),
      group_name__nic: v.optional(v.string()),
      group_name__iew: v.optional(v.string()),
      group_name__niew: v.optional(v.string()),
      group_name__isw: v.optional(v.string()),
      group_name__nisw: v.optional(v.string()),
      group_name__ie: v.optional(v.string()),
      group_name__nie: v.optional(v.string()),
      group_name__empty: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      content_type_id__lte: v.optional(v.string()),
      content_type_id__lt: v.optional(v.string()),
      content_type_id__gte: v.optional(v.string()),
      content_type_id__gt: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(CustomLinkSchema),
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
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasCustomLinksId = os
  .route({ method: 'PUT', path: '/extras/custom-links/{id}/', tags: ['extras'] })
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
      button_class: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The class of the first link in a group will be used for the dropdown button',
          ),
        ),
      ),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      group_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Links with the same group will appear as a dropdown menu'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      link_text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Jinja2 template code for link text'),
      ),
      link_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Jinja2 template code for link URL'),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      new_window: v.optional(
        v.pipe(v.boolean(), v.description('Force link to open in a new window')),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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

export const patchExtrasCustomLinksId = os
  .route({ method: 'PATCH', path: '/extras/custom-links/{id}/', tags: ['extras'] })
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
      button_class: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The class of the first link in a group will be used for the dropdown button',
          ),
        ),
      ),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      group_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Links with the same group will appear as a dropdown menu'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      link_text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Jinja2 template code for link text'),
      ),
      link_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Jinja2 template code for link URL'),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      new_window: v.optional(
        v.pipe(v.boolean(), v.description('Force link to open in a new window')),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    }),
  )
  .output(CustomLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplates = os
  .route({ method: 'GET', path: '/extras/export-templates/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      content_types: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      content_types__n: v.optional(v.string()),
      content_types__ic: v.optional(v.string()),
      content_types__nic: v.optional(v.string()),
      content_types__iew: v.optional(v.string()),
      content_types__niew: v.optional(v.string()),
      content_types__isw: v.optional(v.string()),
      content_types__nisw: v.optional(v.string()),
      content_types__ie: v.optional(v.string()),
      content_types__nie: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      content_type_id__lte: v.optional(v.string()),
      content_type_id__lt: v.optional(v.string()),
      content_type_id__gte: v.optional(v.string()),
      content_type_id__gt: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ExportTemplateSchema),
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
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasExportTemplatesId = os
  .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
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
      as_attachment: v.optional(v.pipe(v.boolean(), v.description('Download file as attachment'))),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      file_extension: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(15)),
          v.description('Extension to append to the rendered filename'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      mime_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Defaults to <code>text/plain</code>'),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      template_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchExtrasExportTemplatesId = os
  .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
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
      as_attachment: v.optional(v.pipe(v.boolean(), v.description('Download file as attachment'))),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      file_extension: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(15)),
          v.description('Extension to append to the rendered filename'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      mime_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Defaults to <code>text/plain</code>'),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      template_code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachments = os
  .route({ method: 'GET', path: '/extras/image-attachments/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      object_id: v.optional(v.string()),
      name: v.optional(v.string()),
      q: v.optional(v.string()),
      created: v.optional(v.string()),
      content_type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      object_id__n: v.optional(v.string()),
      object_id__lte: v.optional(v.string()),
      object_id__lt: v.optional(v.string()),
      object_id__gte: v.optional(v.string()),
      object_id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      content_type__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ImageAttachmentSchema),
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
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasImageAttachmentsId = os
  .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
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
      content_type: v.string(),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      parent: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchExtrasImageAttachmentsId = os
  .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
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
      content_type: v.string(),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      parent: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
    v.object({
      id: v.optional(v.string()),
      interval: v.optional(v.string()),
      status: v.optional(v.string()),
      user: v.optional(v.string()),
      obj_type: v.optional(v.string()),
      name: v.optional(v.string()),
      q: v.optional(v.string()),
      created: v.optional(v.string()),
      created__before: v.optional(v.string()),
      created__after: v.optional(v.string()),
      scheduled: v.optional(v.string()),
      scheduled__before: v.optional(v.string()),
      scheduled__after: v.optional(v.string()),
      started: v.optional(v.string()),
      started__before: v.optional(v.string()),
      started__after: v.optional(v.string()),
      completed: v.optional(v.string()),
      completed__before: v.optional(v.string()),
      completed__after: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      interval__n: v.optional(v.string()),
      interval__lte: v.optional(v.string()),
      interval__lt: v.optional(v.string()),
      interval__gte: v.optional(v.string()),
      interval__gt: v.optional(v.string()),
      status__n: v.optional(v.string()),
      user__n: v.optional(v.string()),
      obj_type__n: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(JobResultSchema),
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
  .output(JobResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasJournalEntries = os
  .route({ method: 'GET', path: '/extras/journal-entries/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      assigned_object_type_id: v.optional(v.string()),
      assigned_object_id: v.optional(v.string()),
      created: v.optional(v.string()),
      kind: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      assigned_object_type: v.optional(v.string()),
      created_by_id: v.optional(v.string()),
      created_by: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      assigned_object_type_id__n: v.optional(v.string()),
      assigned_object_id__n: v.optional(v.string()),
      assigned_object_id__lte: v.optional(v.string()),
      assigned_object_id__lt: v.optional(v.string()),
      assigned_object_id__gte: v.optional(v.string()),
      assigned_object_id__gt: v.optional(v.string()),
      kind__n: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      assigned_object_type__n: v.optional(v.string()),
      created_by_id__n: v.optional(v.string()),
      created_by__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(JournalEntrySchema),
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
  .output(JournalEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasJournalEntriesId = os
  .route({ method: 'PUT', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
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
      assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      assigned_object_id: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(9223372036854776000),
      ),
      assigned_object_type: v.string(),
      comments: v.pipe(v.string(), v.minCodePoints(1)),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      created_by: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      kind: v.optional(v.picklist(['info', 'success', 'warning', 'danger'])),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchExtrasJournalEntriesId = os
  .route({ method: 'PATCH', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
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
      assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      assigned_object_id: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(9223372036854776000),
      ),
      assigned_object_type: v.string(),
      comments: v.pipe(v.string(), v.minCodePoints(1)),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      created_by: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      kind: v.optional(v.picklist(['info', 'success', 'warning', 'danger'])),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
    v.object({
      id: v.optional(v.string()),
      user: v.optional(v.string()),
      user_name: v.optional(v.string()),
      request_id: v.optional(v.string()),
      action: v.optional(v.string()),
      changed_object_type_id: v.optional(v.string()),
      changed_object_id: v.optional(v.string()),
      object_repr: v.optional(v.string()),
      q: v.optional(v.string()),
      time: v.optional(v.string()),
      changed_object_type: v.optional(v.string()),
      user_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      user__n: v.optional(v.string()),
      user_name__n: v.optional(v.string()),
      user_name__ic: v.optional(v.string()),
      user_name__nic: v.optional(v.string()),
      user_name__iew: v.optional(v.string()),
      user_name__niew: v.optional(v.string()),
      user_name__isw: v.optional(v.string()),
      user_name__nisw: v.optional(v.string()),
      user_name__ie: v.optional(v.string()),
      user_name__nie: v.optional(v.string()),
      user_name__empty: v.optional(v.string()),
      action__n: v.optional(v.string()),
      changed_object_type_id__n: v.optional(v.string()),
      changed_object_id__n: v.optional(v.string()),
      changed_object_id__lte: v.optional(v.string()),
      changed_object_id__lt: v.optional(v.string()),
      changed_object_id__gte: v.optional(v.string()),
      changed_object_id__gt: v.optional(v.string()),
      object_repr__n: v.optional(v.string()),
      object_repr__ic: v.optional(v.string()),
      object_repr__nic: v.optional(v.string()),
      object_repr__iew: v.optional(v.string()),
      object_repr__niew: v.optional(v.string()),
      object_repr__isw: v.optional(v.string()),
      object_repr__nisw: v.optional(v.string()),
      object_repr__ie: v.optional(v.string()),
      object_repr__nie: v.optional(v.string()),
      object_repr__empty: v.optional(v.string()),
      changed_object_type__n: v.optional(v.string()),
      user_id__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ObjectChangeSchema),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasSavedFilters = os
  .route({ method: 'GET', path: '/extras/saved-filters/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      content_types: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      enabled: v.optional(v.string()),
      shared: v.optional(v.string()),
      weight: v.optional(v.string()),
      q: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      user_id: v.optional(v.string()),
      user: v.optional(v.string()),
      usable: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      content_types__n: v.optional(v.string()),
      content_types__ic: v.optional(v.string()),
      content_types__nic: v.optional(v.string()),
      content_types__iew: v.optional(v.string()),
      content_types__niew: v.optional(v.string()),
      content_types__isw: v.optional(v.string()),
      content_types__nisw: v.optional(v.string()),
      content_types__ie: v.optional(v.string()),
      content_types__nie: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      weight__n: v.optional(v.string()),
      weight__lte: v.optional(v.string()),
      weight__lt: v.optional(v.string()),
      weight__gte: v.optional(v.string()),
      weight__gt: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      content_type_id__lte: v.optional(v.string()),
      content_type_id__lt: v.optional(v.string()),
      content_type_id__gte: v.optional(v.string()),
      content_type_id__gt: v.optional(v.string()),
      user_id__n: v.optional(v.string()),
      user__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(SavedFilterSchema),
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
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasSavedFiltersId = os
  .route({ method: 'PUT', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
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
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      parameters: v.object({}),
      shared: v.optional(v.boolean()),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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

export const patchExtrasSavedFiltersId = os
  .route({ method: 'PATCH', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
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
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      parameters: v.object({}),
      shared: v.optional(v.boolean()),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    }),
  )
  .output(SavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScripts = os
  .route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScriptsId = os
  .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTags = os
  .route({ method: 'GET', path: '/extras/tags/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      color: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      content_type: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      color__n: v.optional(v.string()),
      color__ic: v.optional(v.string()),
      color__nic: v.optional(v.string()),
      color__iew: v.optional(v.string()),
      color__niew: v.optional(v.string()),
      color__isw: v.optional(v.string()),
      color__nisw: v.optional(v.string()),
      color__ie: v.optional(v.string()),
      color__nie: v.optional(v.string()),
      color__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(TagSchema),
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
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasTagsId = os
  .route({ method: 'PUT', path: '/extras/tags/{id}/', tags: ['extras'] })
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
      color: v.optional(
        v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      tagged_items: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasTagsId = os
  .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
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

export const patchExtrasTagsId = os
  .route({ method: 'PATCH', path: '/extras/tags/{id}/', tags: ['extras'] })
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
      color: v.optional(
        v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      tagged_items: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasWebhooks = os
  .route({ method: 'GET', path: '/extras/webhooks/', tags: ['extras'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type_create: v.optional(v.string()),
      type_update: v.optional(v.string()),
      type_delete: v.optional(v.string()),
      payload_url: v.optional(v.string()),
      enabled: v.optional(v.string()),
      http_method: v.optional(v.string()),
      http_content_type: v.optional(v.string()),
      secret: v.optional(v.string()),
      ssl_verification: v.optional(v.string()),
      ca_file_path: v.optional(v.string()),
      q: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      content_types: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      payload_url__n: v.optional(v.string()),
      payload_url__ic: v.optional(v.string()),
      payload_url__nic: v.optional(v.string()),
      payload_url__iew: v.optional(v.string()),
      payload_url__niew: v.optional(v.string()),
      payload_url__isw: v.optional(v.string()),
      payload_url__nisw: v.optional(v.string()),
      payload_url__ie: v.optional(v.string()),
      payload_url__nie: v.optional(v.string()),
      payload_url__empty: v.optional(v.string()),
      http_method__n: v.optional(v.string()),
      http_content_type__n: v.optional(v.string()),
      http_content_type__ic: v.optional(v.string()),
      http_content_type__nic: v.optional(v.string()),
      http_content_type__iew: v.optional(v.string()),
      http_content_type__niew: v.optional(v.string()),
      http_content_type__isw: v.optional(v.string()),
      http_content_type__nisw: v.optional(v.string()),
      http_content_type__ie: v.optional(v.string()),
      http_content_type__nie: v.optional(v.string()),
      http_content_type__empty: v.optional(v.string()),
      secret__n: v.optional(v.string()),
      secret__ic: v.optional(v.string()),
      secret__nic: v.optional(v.string()),
      secret__iew: v.optional(v.string()),
      secret__niew: v.optional(v.string()),
      secret__isw: v.optional(v.string()),
      secret__nisw: v.optional(v.string()),
      secret__ie: v.optional(v.string()),
      secret__nie: v.optional(v.string()),
      secret__empty: v.optional(v.string()),
      ca_file_path__n: v.optional(v.string()),
      ca_file_path__ic: v.optional(v.string()),
      ca_file_path__nic: v.optional(v.string()),
      ca_file_path__iew: v.optional(v.string()),
      ca_file_path__niew: v.optional(v.string()),
      ca_file_path__isw: v.optional(v.string()),
      ca_file_path__nisw: v.optional(v.string()),
      ca_file_path__ie: v.optional(v.string()),
      ca_file_path__nie: v.optional(v.string()),
      ca_file_path__empty: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      content_type_id__lte: v.optional(v.string()),
      content_type_id__lt: v.optional(v.string()),
      content_type_id__gte: v.optional(v.string()),
      content_type_id__gt: v.optional(v.string()),
      content_types__n: v.optional(v.string()),
      content_types__ic: v.optional(v.string()),
      content_types__nic: v.optional(v.string()),
      content_types__iew: v.optional(v.string()),
      content_types__niew: v.optional(v.string()),
      content_types__isw: v.optional(v.string()),
      content_types__nisw: v.optional(v.string()),
      content_types__ie: v.optional(v.string()),
      content_types__nie: v.optional(v.string()),
      ordering: v.optional(v.string()),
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
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(WebhookSchema),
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
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasWebhooksId = os
  .route({ method: 'PUT', path: '/extras/webhooks/{id}/', tags: ['extras'] })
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
      additional_headers: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
          ),
        ),
      ),
      body_template: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
          ),
        ),
      ),
      ca_file_path: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
          v.description(
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
          ),
        ),
      ),
      conditions: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'A set of conditions which determine whether the webhook will be generated.',
          ),
        ),
      ),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      http_content_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
          ),
        ),
      ),
      http_method: v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      payload_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
        ),
      ),
      secret: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
          ),
        ),
      ),
      ssl_verification: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Enable SSL certificate verification. Disable with caution!'),
        ),
      ),
      type_create: v.optional(
        v.pipe(v.boolean(), v.description('Call this webhook when a matching object is created.')),
      ),
      type_delete: v.optional(
        v.pipe(v.boolean(), v.description('Call this webhook when a matching object is deleted.')),
      ),
      type_update: v.optional(
        v.pipe(v.boolean(), v.description('Call this webhook when a matching object is updated.')),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasWebhooksId = os
  .route({ method: 'DELETE', path: '/extras/webhooks/{id}/', tags: ['extras'], successStatus: 204 })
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

export const patchExtrasWebhooksId = os
  .route({ method: 'PATCH', path: '/extras/webhooks/{id}/', tags: ['extras'] })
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
      additional_headers: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
          ),
        ),
      ),
      body_template: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
          ),
        ),
      ),
      ca_file_path: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
          v.description(
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
          ),
        ),
      ),
      conditions: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'A set of conditions which determine whether the webhook will be generated.',
          ),
        ),
      ),
      content_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      http_content_type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
          ),
        ),
      ),
      http_method: v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      payload_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
        ),
      ),
      secret: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
          ),
        ),
      ),
      ssl_verification: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Enable SSL certificate verification. Disable with caution!'),
        ),
      ),
      type_create: v.optional(
        v.pipe(v.boolean(), v.description('Call this webhook when a matching object is created.')),
      ),
      type_delete: v.optional(
        v.pipe(v.boolean(), v.description('Call this webhook when a matching object is deleted.')),
      ),
      type_update: v.optional(
        v.pipe(v.boolean(), v.description('Call this webhook when a matching object is updated.')),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
