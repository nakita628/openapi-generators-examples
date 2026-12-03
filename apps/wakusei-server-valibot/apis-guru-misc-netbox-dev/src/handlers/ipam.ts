import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  FHRPGroupAssignmentSchema,
  FHRPGroupSchema,
  IPAddressSchema,
  IPRangeSchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  NestedIPAddressSchema,
  NestedTagSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  RouteTargetSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  VLANGroupSchema,
  VLANSchema,
  VRFSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

export const getIpamAggregates = os
  .route({ method: 'GET', path: '/ipam/aggregates/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      date_added: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      family: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      prefix: v.optional(v.string()),
      rir_id: v.optional(v.string()),
      rir: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      date_added__n: v.optional(v.string()),
      date_added__lte: v.optional(v.string()),
      date_added__lt: v.optional(v.string()),
      date_added__gte: v.optional(v.string()),
      date_added__gt: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      rir_id__n: v.optional(v.string()),
      rir__n: v.optional(v.string()),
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
      results: v.array(AggregateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamAggregates = os
  .route({ method: 'POST', path: '/ipam/aggregates/', tags: ['ipam'], successStatus: 201 })
  .input(WritableAggregateSchema)
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAggregates = os
  .route({ method: 'PUT', path: '/ipam/aggregates/', tags: ['ipam'] })
  .input(WritableAggregateSchema)
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAggregates = os
  .route({ method: 'DELETE', path: '/ipam/aggregates/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamAggregates = os
  .route({ method: 'PATCH', path: '/ipam/aggregates/', tags: ['ipam'] })
  .input(WritableAggregateSchema)
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamAggregatesId = os
  .route({ method: 'GET', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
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
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAggregatesId = os
  .route({ method: 'PUT', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      date_added: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      prefix: v.string(),
      rir: v.pipe(v.number(), v.integer()),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAggregatesId = os
  .route({ method: 'DELETE', path: '/ipam/aggregates/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamAggregatesId = os
  .route({ method: 'PATCH', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      date_added: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      prefix: v.string(),
      rir: v.pipe(v.number(), v.integer()),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamAsns = os
  .route({ method: 'GET', path: '/ipam/asns/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      asn: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      rir_id: v.optional(v.string()),
      rir: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      asn__n: v.optional(v.string()),
      asn__lte: v.optional(v.string()),
      asn__lt: v.optional(v.string()),
      asn__gte: v.optional(v.string()),
      asn__gt: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      rir_id__n: v.optional(v.string()),
      rir__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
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
      results: v.array(ASNSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamAsns = os
  .route({ method: 'POST', path: '/ipam/asns/', tags: ['ipam'], successStatus: 201 })
  .input(WritableASNSchema)
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAsns = os
  .route({ method: 'PUT', path: '/ipam/asns/', tags: ['ipam'] })
  .input(WritableASNSchema)
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAsns = os
  .route({ method: 'DELETE', path: '/ipam/asns/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamAsns = os
  .route({ method: 'PATCH', path: '/ipam/asns/', tags: ['ipam'] })
  .input(WritableASNSchema)
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamAsnsId = os
  .route({ method: 'GET', path: '/ipam/asns/{id}/', tags: ['ipam'] })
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
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAsnsId = os
  .route({ method: 'PUT', path: '/ipam/asns/{id}/', tags: ['ipam'] })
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
      asn: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
        v.description('32-bit autonomous system number'),
      ),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      provider_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rir: v.pipe(v.number(), v.integer()),
      site_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAsnsId = os
  .route({ method: 'DELETE', path: '/ipam/asns/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamAsnsId = os
  .route({ method: 'PATCH', path: '/ipam/asns/{id}/', tags: ['ipam'] })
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
      asn: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)),
        v.description('32-bit autonomous system number'),
      ),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      provider_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rir: v.pipe(v.number(), v.integer()),
      site_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroupAssignments = os
  .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      group_id: v.optional(v.string()),
      interface_type: v.optional(v.string()),
      interface_id: v.optional(v.string()),
      priority: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      device: v.optional(v.string()),
      device_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      interface_type__n: v.optional(v.string()),
      interface_id__n: v.optional(v.string()),
      interface_id__lte: v.optional(v.string()),
      interface_id__lt: v.optional(v.string()),
      interface_id__gte: v.optional(v.string()),
      interface_id__gt: v.optional(v.string()),
      priority__n: v.optional(v.string()),
      priority__lte: v.optional(v.string()),
      priority__lt: v.optional(v.string()),
      priority__gte: v.optional(v.string()),
      priority__gt: v.optional(v.string()),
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
      results: v.array(FHRPGroupAssignmentSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamFhrpGroupAssignments = os
  .route({
    method: 'POST',
    path: '/ipam/fhrp-group-assignments/',
    tags: ['ipam'],
    successStatus: 201,
  })
  .input(WritableFHRPGroupAssignmentSchema)
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupAssignments = os
  .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
  .input(WritableFHRPGroupAssignmentSchema)
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamFhrpGroupAssignments = os
  .route({
    method: 'DELETE',
    path: '/ipam/fhrp-group-assignments/',
    tags: ['ipam'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamFhrpGroupAssignments = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
  .input(WritableFHRPGroupAssignmentSchema)
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroupAssignmentsId = os
  .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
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
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupAssignmentsId = os
  .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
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
      group: v.pipe(v.number(), v.integer()),
      interface: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      interface_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      interface_type: v.string(),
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
      priority: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamFhrpGroupAssignmentsId = os
  .route({
    method: 'DELETE',
    path: '/ipam/fhrp-group-assignments/{id}/',
    tags: ['ipam'],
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

export const patchIpamFhrpGroupAssignmentsId = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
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
      group: v.pipe(v.number(), v.integer()),
      interface: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      interface_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      interface_type: v.string(),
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
      priority: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroups = os
  .route({ method: 'GET', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      group_id: v.optional(v.string()),
      name: v.optional(v.string()),
      auth_key: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      protocol: v.optional(v.string()),
      auth_type: v.optional(v.string()),
      related_ip: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group_id__lte: v.optional(v.string()),
      group_id__lt: v.optional(v.string()),
      group_id__gte: v.optional(v.string()),
      group_id__gt: v.optional(v.string()),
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
      auth_key__n: v.optional(v.string()),
      auth_key__ic: v.optional(v.string()),
      auth_key__nic: v.optional(v.string()),
      auth_key__iew: v.optional(v.string()),
      auth_key__niew: v.optional(v.string()),
      auth_key__isw: v.optional(v.string()),
      auth_key__nisw: v.optional(v.string()),
      auth_key__ie: v.optional(v.string()),
      auth_key__nie: v.optional(v.string()),
      auth_key__empty: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      protocol__n: v.optional(v.string()),
      auth_type__n: v.optional(v.string()),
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
      results: v.array(FHRPGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamFhrpGroups = os
  .route({ method: 'POST', path: '/ipam/fhrp-groups/', tags: ['ipam'], successStatus: 201 })
  .input(FHRPGroupSchema)
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroups = os
  .route({ method: 'PUT', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
  .input(FHRPGroupSchema)
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamFhrpGroups = os
  .route({ method: 'DELETE', path: '/ipam/fhrp-groups/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamFhrpGroups = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
  .input(FHRPGroupSchema)
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroupsId = os
  .route({ method: 'GET', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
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
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupsId = os
  .route({ method: 'PUT', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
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
      auth_key: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      auth_type: v.optional(v.picklist(['plaintext', 'md5'])),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ip_addresses: v.optional(
        v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true })),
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
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      protocol: v.picklist(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamFhrpGroupsId = os
  .route({ method: 'DELETE', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamFhrpGroupsId = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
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
      auth_key: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      auth_type: v.optional(v.picklist(['plaintext', 'md5'])),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ip_addresses: v.optional(
        v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true })),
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
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      protocol: v.picklist(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpAddresses = os
  .route({ method: 'GET', path: '/ipam/ip-addresses/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      dns_name: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      family: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      parent: v.optional(v.string()),
      address: v.optional(v.string()),
      mask_length: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vrf_id: v.optional(v.string()),
      vrf: v.optional(v.string()),
      present_in_vrf_id: v.optional(v.string()),
      present_in_vrf: v.optional(v.string()),
      device: v.optional(v.string()),
      device_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      interface: v.optional(v.string()),
      interface_id: v.optional(v.string()),
      vminterface: v.optional(v.string()),
      vminterface_id: v.optional(v.string()),
      fhrpgroup_id: v.optional(v.string()),
      assigned_to_interface: v.optional(v.string()),
      status: v.optional(v.string()),
      role: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      dns_name__n: v.optional(v.string()),
      dns_name__ic: v.optional(v.string()),
      dns_name__nic: v.optional(v.string()),
      dns_name__iew: v.optional(v.string()),
      dns_name__niew: v.optional(v.string()),
      dns_name__isw: v.optional(v.string()),
      dns_name__nisw: v.optional(v.string()),
      dns_name__ie: v.optional(v.string()),
      dns_name__nie: v.optional(v.string()),
      dns_name__empty: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      interface__n: v.optional(v.string()),
      interface_id__n: v.optional(v.string()),
      vminterface__n: v.optional(v.string()),
      vminterface_id__n: v.optional(v.string()),
      fhrpgroup_id__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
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
      results: v.array(IPAddressSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamIpAddresses = os
  .route({ method: 'POST', path: '/ipam/ip-addresses/', tags: ['ipam'], successStatus: 201 })
  .input(WritableIPAddressSchema)
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpAddresses = os
  .route({ method: 'PUT', path: '/ipam/ip-addresses/', tags: ['ipam'] })
  .input(WritableIPAddressSchema)
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpAddresses = os
  .route({ method: 'DELETE', path: '/ipam/ip-addresses/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamIpAddresses = os
  .route({ method: 'PATCH', path: '/ipam/ip-addresses/', tags: ['ipam'] })
  .input(WritableIPAddressSchema)
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpAddressesId = os
  .route({ method: 'GET', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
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
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpAddressesId = os
  .route({ method: 'PUT', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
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
      address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
      assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      assigned_object_id: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
      ),
      assigned_object_type: v.optional(v.nullable(v.string())),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      dns_name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
            v.maxCodePoints(255),
          ),
          v.description('Hostname or FQDN (not case-sensitive)'),
        ),
      ),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      nat_inside: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The IP for which this address is the "outside" IP'),
        ),
      ),
      nat_outside: v.optional(
        v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true })),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
          v.description('The functional role of this IP'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']),
          v.description('The operational status of this IP'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpAddressesId = os
  .route({ method: 'DELETE', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamIpAddressesId = os
  .route({ method: 'PATCH', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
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
      address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
      assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      assigned_object_id: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000))),
      ),
      assigned_object_type: v.optional(v.nullable(v.string())),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      dns_name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
            v.maxCodePoints(255),
          ),
          v.description('Hostname or FQDN (not case-sensitive)'),
        ),
      ),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      nat_inside: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The IP for which this address is the "outside" IP'),
        ),
      ),
      nat_outside: v.optional(
        v.pipe(v.array(NestedIPAddressSchema), v.metadata({ readOnly: true })),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
          v.description('The functional role of this IP'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']),
          v.description('The operational status of this IP'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRanges = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      description: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      family: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      start_address: v.optional(v.string()),
      end_address: v.optional(v.string()),
      contains: v.optional(v.string()),
      vrf_id: v.optional(v.string()),
      vrf: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      status: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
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
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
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
      results: v.array(IPRangeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamIpRanges = os
  .route({ method: 'POST', path: '/ipam/ip-ranges/', tags: ['ipam'], successStatus: 201 })
  .input(WritableIPRangeSchema)
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpRanges = os
  .route({ method: 'PUT', path: '/ipam/ip-ranges/', tags: ['ipam'] })
  .input(WritableIPRangeSchema)
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpRanges = os
  .route({ method: 'DELETE', path: '/ipam/ip-ranges/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamIpRanges = os
  .route({ method: 'PATCH', path: '/ipam/ip-ranges/', tags: ['ipam'] })
  .input(WritableIPRangeSchema)
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRangesId = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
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
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpRangesId = os
  .route({ method: 'PUT', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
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
      children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      end_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      role: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The primary function of this range'),
        ),
      ),
      size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      start_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'reserved', 'deprecated']),
          v.description('Operational status of this range'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpRangesId = os
  .route({ method: 'DELETE', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamIpRangesId = os
  .route({ method: 'PATCH', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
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
      children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      end_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      role: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The primary function of this range'),
        ),
      ),
      size: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      start_address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'reserved', 'deprecated']),
          v.description('Operational status of this range'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRangesIdAvailableIps = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/available-ips/', tags: ['ipam'] })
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
  .output(v.array(AvailableIPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamIpRangesIdAvailableIps = os
  .route({
    method: 'POST',
    path: '/ipam/ip-ranges/{id}/available-ips/',
    tags: ['ipam'],
    successStatus: 201,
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
      address: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      family: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(v.array(IPAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpnTerminations = os
  .route({ method: 'GET', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      assigned_object_type_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      l2vpn_id: v.optional(v.string()),
      l2vpn: v.optional(v.string()),
      region: v.optional(v.string()),
      region_id: v.optional(v.string()),
      site: v.optional(v.string()),
      site_id: v.optional(v.string()),
      device: v.optional(v.string()),
      device_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      interface: v.optional(v.string()),
      interface_id: v.optional(v.string()),
      vminterface: v.optional(v.string()),
      vminterface_id: v.optional(v.string()),
      vlan: v.optional(v.string()),
      vlan_vid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_id: v.optional(v.string()),
      assigned_object_type: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      assigned_object_type_id__n: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      l2vpn_id__n: v.optional(v.string()),
      l2vpn__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      virtual_machine__n: v.optional(v.string()),
      virtual_machine_id__n: v.optional(v.string()),
      interface__n: v.optional(v.string()),
      interface_id__n: v.optional(v.string()),
      vminterface__n: v.optional(v.string()),
      vminterface_id__n: v.optional(v.string()),
      vlan__n: v.optional(v.string()),
      vlan_vid__n: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_id__n: v.optional(v.string()),
      assigned_object_type__n: v.optional(v.string()),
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
      results: v.array(L2VPNTerminationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamL2vpnTerminations = os
  .route({ method: 'POST', path: '/ipam/l2vpn-terminations/', tags: ['ipam'], successStatus: 201 })
  .input(WritableL2VPNTerminationSchema)
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnTerminations = os
  .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
  .input(WritableL2VPNTerminationSchema)
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamL2vpnTerminations = os
  .route({
    method: 'DELETE',
    path: '/ipam/l2vpn-terminations/',
    tags: ['ipam'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamL2vpnTerminations = os
  .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
  .input(WritableL2VPNTerminationSchema)
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpnTerminationsId = os
  .route({ method: 'GET', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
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
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnTerminationsId = os
  .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      l2vpn: v.pipe(v.number(), v.integer()),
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
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamL2vpnTerminationsId = os
  .route({
    method: 'DELETE',
    path: '/ipam/l2vpn-terminations/{id}/',
    tags: ['ipam'],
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

export const patchIpamL2vpnTerminationsId = os
  .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      l2vpn: v.pipe(v.number(), v.integer()),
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
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpns = os
  .route({ method: 'GET', path: '/ipam/l2vpns/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      identifier: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      type: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      import_target_id: v.optional(v.string()),
      import_target: v.optional(v.string()),
      export_target_id: v.optional(v.string()),
      export_target: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      identifier__n: v.optional(v.string()),
      identifier__lte: v.optional(v.string()),
      identifier__lt: v.optional(v.string()),
      identifier__gte: v.optional(v.string()),
      identifier__gt: v.optional(v.string()),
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
      type__n: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      import_target_id__n: v.optional(v.string()),
      import_target__n: v.optional(v.string()),
      export_target_id__n: v.optional(v.string()),
      export_target__n: v.optional(v.string()),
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
      results: v.array(L2VPNSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamL2vpns = os
  .route({ method: 'POST', path: '/ipam/l2vpns/', tags: ['ipam'], successStatus: 201 })
  .input(WritableL2VPNSchema)
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpns = os
  .route({ method: 'PUT', path: '/ipam/l2vpns/', tags: ['ipam'] })
  .input(WritableL2VPNSchema)
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamL2vpns = os
  .route({ method: 'DELETE', path: '/ipam/l2vpns/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamL2vpns = os
  .route({ method: 'PATCH', path: '/ipam/l2vpns/', tags: ['ipam'] })
  .input(WritableL2VPNSchema)
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpnsId = os
  .route({ method: 'GET', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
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
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnsId = os
  .route({ method: 'PUT', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      export_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      identifier: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9223372036854776000),
            v.maxValue(9223372036854776000),
          ),
        ),
      ),
      import_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      type: v.picklist([
        'vpws',
        'vpls',
        'vxlan',
        'vxlan-evpn',
        'mpls-evpn',
        'pbb-evpn',
        'epl',
        'evpl',
        'ep-lan',
        'evp-lan',
        'ep-tree',
        'evp-tree',
      ]),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamL2vpnsId = os
  .route({ method: 'DELETE', path: '/ipam/l2vpns/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamL2vpnsId = os
  .route({ method: 'PATCH', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      export_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      identifier: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9223372036854776000),
            v.maxValue(9223372036854776000),
          ),
        ),
      ),
      import_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      type: v.picklist([
        'vpws',
        'vpls',
        'vxlan',
        'vxlan-evpn',
        'mpls-evpn',
        'pbb-evpn',
        'epl',
        'evpl',
        'ep-lan',
        'evp-lan',
        'ep-tree',
        'evp-tree',
      ]),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixes = os
  .route({ method: 'GET', path: '/ipam/prefixes/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      is_pool: v.optional(v.string()),
      mark_utilized: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      family: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      prefix: v.optional(v.string()),
      within: v.optional(v.string()),
      within_include: v.optional(v.string()),
      contains: v.optional(v.string()),
      depth: v.optional(v.string()),
      children: v.optional(v.string()),
      mask_length: v.optional(v.string()),
      mask_length__gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      mask_length__lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vrf_id: v.optional(v.string()),
      vrf: v.optional(v.string()),
      present_in_vrf_id: v.optional(v.string()),
      present_in_vrf: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      vlan_id: v.optional(v.string()),
      vlan_vid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      status: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      depth__n: v.optional(v.string()),
      depth__lte: v.optional(v.string()),
      depth__lt: v.optional(v.string()),
      depth__gte: v.optional(v.string()),
      depth__gt: v.optional(v.string()),
      children__n: v.optional(v.string()),
      children__lte: v.optional(v.string()),
      children__lt: v.optional(v.string()),
      children__gte: v.optional(v.string()),
      children__gt: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      vlan_id__n: v.optional(v.string()),
      vlan_vid__n: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      vlan_vid__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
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
      results: v.array(PrefixSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamPrefixes = os
  .route({ method: 'POST', path: '/ipam/prefixes/', tags: ['ipam'], successStatus: 201 })
  .input(WritablePrefixSchema)
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamPrefixes = os
  .route({ method: 'PUT', path: '/ipam/prefixes/', tags: ['ipam'] })
  .input(WritablePrefixSchema)
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamPrefixes = os
  .route({ method: 'DELETE', path: '/ipam/prefixes/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamPrefixes = os
  .route({ method: 'PATCH', path: '/ipam/prefixes/', tags: ['ipam'] })
  .input(WritablePrefixSchema)
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesId = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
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
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamPrefixesId = os
  .route({ method: 'PUT', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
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
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_pool: v.optional(
        v.pipe(
          v.boolean(),
          v.description('All IP addresses within this prefix are considered usable'),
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
      mark_utilized: v.optional(v.pipe(v.boolean(), v.description('Treat as 100% utilized'))),
      prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
      role: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The primary function of this prefix'),
        ),
      ),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(
        v.pipe(
          v.picklist(['container', 'active', 'reserved', 'deprecated']),
          v.description('Operational status of this prefix'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamPrefixesId = os
  .route({ method: 'DELETE', path: '/ipam/prefixes/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamPrefixesId = os
  .route({ method: 'PATCH', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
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
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      children: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_pool: v.optional(
        v.pipe(
          v.boolean(),
          v.description('All IP addresses within this prefix are considered usable'),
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
      mark_utilized: v.optional(v.pipe(v.boolean(), v.description('Treat as 100% utilized'))),
      prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
      role: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The primary function of this prefix'),
        ),
      ),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(
        v.pipe(
          v.picklist(['container', 'active', 'reserved', 'deprecated']),
          v.description('Operational status of this prefix'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailableIps = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-ips/', tags: ['ipam'] })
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
  .output(v.array(AvailableIPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamPrefixesIdAvailableIps = os
  .route({
    method: 'POST',
    path: '/ipam/prefixes/{id}/available-ips/',
    tags: ['ipam'],
    successStatus: 201,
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
      address: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
      ),
      family: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(v.array(IPAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailablePrefixes = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-prefixes/', tags: ['ipam'] })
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
  .output(v.array(AvailablePrefixSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamPrefixesIdAvailablePrefixes = os
  .route({
    method: 'POST',
    path: '/ipam/prefixes/{id}/available-prefixes/',
    tags: ['ipam'],
    successStatus: 201,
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
      prefix_length: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.array(PrefixSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirs = os
  .route({ method: 'GET', path: '/ipam/rirs/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      is_private: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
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
      results: v.array(RIRSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamRirs = os
  .route({ method: 'POST', path: '/ipam/rirs/', tags: ['ipam'], successStatus: 201 })
  .input(RIRSchema)
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRirs = os
  .route({ method: 'PUT', path: '/ipam/rirs/', tags: ['ipam'] })
  .input(RIRSchema)
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRirs = os
  .route({ method: 'DELETE', path: '/ipam/rirs/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRirs = os
  .route({ method: 'PATCH', path: '/ipam/rirs/', tags: ['ipam'] })
  .input(RIRSchema)
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirsId = os
  .route({ method: 'GET', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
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
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRirsId = os
  .route({ method: 'PUT', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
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
      aggregate_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_private: v.optional(
        v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRirsId = os
  .route({ method: 'DELETE', path: '/ipam/rirs/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamRirsId = os
  .route({ method: 'PATCH', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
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
      aggregate_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_private: v.optional(
        v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRoles = os
  .route({ method: 'GET', path: '/ipam/roles/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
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
      results: v.array(RoleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamRoles = os
  .route({ method: 'POST', path: '/ipam/roles/', tags: ['ipam'], successStatus: 201 })
  .input(RoleSchema)
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRoles = os
  .route({ method: 'PUT', path: '/ipam/roles/', tags: ['ipam'] })
  .input(RoleSchema)
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRoles = os
  .route({ method: 'DELETE', path: '/ipam/roles/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRoles = os
  .route({ method: 'PATCH', path: '/ipam/roles/', tags: ['ipam'] })
  .input(RoleSchema)
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRolesId = os
  .route({ method: 'GET', path: '/ipam/roles/{id}/', tags: ['ipam'] })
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
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRolesId = os
  .route({ method: 'PUT', path: '/ipam/roles/{id}/', tags: ['ipam'] })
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRolesId = os
  .route({ method: 'DELETE', path: '/ipam/roles/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamRolesId = os
  .route({ method: 'PATCH', path: '/ipam/roles/{id}/', tags: ['ipam'] })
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRouteTargets = os
  .route({ method: 'GET', path: '/ipam/route-targets/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      importing_vrf_id: v.optional(v.string()),
      importing_vrf: v.optional(v.string()),
      exporting_vrf_id: v.optional(v.string()),
      exporting_vrf: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      importing_vrf_id__n: v.optional(v.string()),
      importing_vrf__n: v.optional(v.string()),
      exporting_vrf_id__n: v.optional(v.string()),
      exporting_vrf__n: v.optional(v.string()),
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
      results: v.array(RouteTargetSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamRouteTargets = os
  .route({ method: 'POST', path: '/ipam/route-targets/', tags: ['ipam'], successStatus: 201 })
  .input(WritableRouteTargetSchema)
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRouteTargets = os
  .route({ method: 'PUT', path: '/ipam/route-targets/', tags: ['ipam'] })
  .input(WritableRouteTargetSchema)
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRouteTargets = os
  .route({ method: 'DELETE', path: '/ipam/route-targets/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRouteTargets = os
  .route({ method: 'PATCH', path: '/ipam/route-targets/', tags: ['ipam'] })
  .input(WritableRouteTargetSchema)
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRouteTargetsId = os
  .route({ method: 'GET', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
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
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRouteTargetsId = os
  .route({ method: 'PUT', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(21)),
        v.description('Route target value (formatted in accordance with RFC 4360)'),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRouteTargetsId = os
  .route({
    method: 'DELETE',
    path: '/ipam/route-targets/{id}/',
    tags: ['ipam'],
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

export const patchIpamRouteTargetsId = os
  .route({ method: 'PATCH', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(21)),
        v.description('Route target value (formatted in accordance with RFC 4360)'),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServiceTemplates = os
  .route({ method: 'GET', path: '/ipam/service-templates/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
      protocol__n: v.optional(v.string()),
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
      results: v.array(ServiceTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamServiceTemplates = os
  .route({ method: 'POST', path: '/ipam/service-templates/', tags: ['ipam'], successStatus: 201 })
  .input(WritableServiceTemplateSchema)
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServiceTemplates = os
  .route({ method: 'PUT', path: '/ipam/service-templates/', tags: ['ipam'] })
  .input(WritableServiceTemplateSchema)
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamServiceTemplates = os
  .route({ method: 'DELETE', path: '/ipam/service-templates/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamServiceTemplates = os
  .route({ method: 'PATCH', path: '/ipam/service-templates/', tags: ['ipam'] })
  .input(WritableServiceTemplateSchema)
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServiceTemplatesId = os
  .route({ method: 'GET', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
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
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServiceTemplatesId = os
  .route({ method: 'PUT', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      protocol: v.picklist(['tcp', 'udp', 'sctp']),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamServiceTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/ipam/service-templates/{id}/',
    tags: ['ipam'],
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

export const patchIpamServiceTemplatesId = os
  .route({ method: 'PATCH', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      protocol: v.picklist(['tcp', 'udp', 'sctp']),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServices = os
  .route({ method: 'GET', path: '/ipam/services/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
      ipaddress_id: v.optional(v.string()),
      ipaddress: v.optional(v.string()),
      port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
      protocol__n: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_machine_id__n: v.optional(v.string()),
      virtual_machine__n: v.optional(v.string()),
      ipaddress_id__n: v.optional(v.string()),
      ipaddress__n: v.optional(v.string()),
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
      results: v.array(ServiceSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamServices = os
  .route({ method: 'POST', path: '/ipam/services/', tags: ['ipam'], successStatus: 201 })
  .input(WritableServiceSchema)
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServices = os
  .route({ method: 'PUT', path: '/ipam/services/', tags: ['ipam'] })
  .input(WritableServiceSchema)
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamServices = os
  .route({ method: 'DELETE', path: '/ipam/services/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamServices = os
  .route({ method: 'PATCH', path: '/ipam/services/', tags: ['ipam'] })
  .input(WritableServiceSchema)
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServicesId = os
  .route({ method: 'GET', path: '/ipam/services/{id}/', tags: ['ipam'] })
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
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServicesId = os
  .route({ method: 'PUT', path: '/ipam/services/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      ipaddresses: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      protocol: v.picklist(['tcp', 'udp', 'sctp']),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamServicesId = os
  .route({ method: 'DELETE', path: '/ipam/services/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamServicesId = os
  .route({ method: 'PATCH', path: '/ipam/services/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      ipaddresses: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ports: v.array(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
      protocol: v.picklist(['tcp', 'udp', 'sctp']),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroups = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      min_vid: v.optional(v.string()),
      max_vid: v.optional(v.string()),
      description: v.optional(v.string()),
      scope_id: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      scope_type: v.optional(v.string()),
      region: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      sitegroup: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      site: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      rack: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      clustergroup: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      cluster: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
      min_vid__n: v.optional(v.string()),
      min_vid__lte: v.optional(v.string()),
      min_vid__lt: v.optional(v.string()),
      min_vid__gte: v.optional(v.string()),
      min_vid__gt: v.optional(v.string()),
      max_vid__n: v.optional(v.string()),
      max_vid__lte: v.optional(v.string()),
      max_vid__lt: v.optional(v.string()),
      max_vid__gte: v.optional(v.string()),
      max_vid__gt: v.optional(v.string()),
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
      scope_id__n: v.optional(v.string()),
      scope_id__lte: v.optional(v.string()),
      scope_id__lt: v.optional(v.string()),
      scope_id__gte: v.optional(v.string()),
      scope_id__gt: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      scope_type__n: v.optional(v.string()),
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
      results: v.array(VLANGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVlanGroups = os
  .route({ method: 'POST', path: '/ipam/vlan-groups/', tags: ['ipam'], successStatus: 201 })
  .input(VLANGroupSchema)
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlanGroups = os
  .route({ method: 'PUT', path: '/ipam/vlan-groups/', tags: ['ipam'] })
  .input(VLANGroupSchema)
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlanGroups = os
  .route({ method: 'DELETE', path: '/ipam/vlan-groups/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVlanGroups = os
  .route({ method: 'PATCH', path: '/ipam/vlan-groups/', tags: ['ipam'] })
  .input(VLANGroupSchema)
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroupsId = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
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
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlanGroupsId = os
  .route({ method: 'PUT', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      max_vid: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
          v.description('Highest permissible ID of a child VLAN'),
        ),
      ),
      min_vid: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
          v.description('Lowest permissible ID of a child VLAN'),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      scope: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      scope_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      scope_type: v.optional(v.nullable(v.string())),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlanGroupsId = os
  .route({ method: 'DELETE', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamVlanGroupsId = os
  .route({ method: 'PATCH', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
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
      max_vid: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
          v.description('Highest permissible ID of a child VLAN'),
        ),
      ),
      min_vid: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
          v.description('Lowest permissible ID of a child VLAN'),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      scope: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      scope_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      scope_type: v.optional(v.nullable(v.string())),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroupsIdAvailableVlans = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/available-vlans/', tags: ['ipam'] })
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
  .output(v.array(AvailableVLANSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVlanGroupsIdAvailableVlans = os
  .route({
    method: 'POST',
    path: '/ipam/vlan-groups/{id}/available-vlans/',
    tags: ['ipam'],
    successStatus: 201,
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(v.array(VLANSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlans = os
  .route({ method: 'GET', path: '/ipam/vlans/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      vid: v.optional(v.string()),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      status: v.optional(v.string()),
      available_on_device: v.optional(v.string()),
      available_on_virtualmachine: v.optional(v.string()),
      l2vpn_id: v.optional(v.string()),
      l2vpn: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      vid__n: v.optional(v.string()),
      vid__lte: v.optional(v.string()),
      vid__lt: v.optional(v.string()),
      vid__gte: v.optional(v.string()),
      vid__gt: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      l2vpn_id__n: v.optional(v.string()),
      l2vpn__n: v.optional(v.string()),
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
      results: v.array(VLANSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVlans = os
  .route({ method: 'POST', path: '/ipam/vlans/', tags: ['ipam'], successStatus: 201 })
  .input(WritableVLANSchema)
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlans = os
  .route({ method: 'PUT', path: '/ipam/vlans/', tags: ['ipam'] })
  .input(WritableVLANSchema)
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlans = os
  .route({ method: 'DELETE', path: '/ipam/vlans/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVlans = os
  .route({ method: 'PATCH', path: '/ipam/vlans/', tags: ['ipam'] })
  .input(WritableVLANSchema)
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlansId = os
  .route({ method: 'GET', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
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
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlansId = os
  .route({ method: 'PUT', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlansId = os
  .route({ method: 'DELETE', path: '/ipam/vlans/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamVlansId = os
  .route({ method: 'PATCH', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVrfs = os
  .route({ method: 'GET', path: '/ipam/vrfs/', tags: ['ipam'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      rd: v.optional(v.string()),
      enforce_unique: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      import_target_id: v.optional(v.string()),
      import_target: v.optional(v.string()),
      export_target_id: v.optional(v.string()),
      export_target: v.optional(v.string()),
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
      rd__n: v.optional(v.string()),
      rd__ic: v.optional(v.string()),
      rd__nic: v.optional(v.string()),
      rd__iew: v.optional(v.string()),
      rd__niew: v.optional(v.string()),
      rd__isw: v.optional(v.string()),
      rd__nisw: v.optional(v.string()),
      rd__ie: v.optional(v.string()),
      rd__nie: v.optional(v.string()),
      rd__empty: v.optional(v.string()),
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
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      import_target_id__n: v.optional(v.string()),
      import_target__n: v.optional(v.string()),
      export_target_id__n: v.optional(v.string()),
      export_target__n: v.optional(v.string()),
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
      results: v.array(VRFSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVrfs = os
  .route({ method: 'POST', path: '/ipam/vrfs/', tags: ['ipam'], successStatus: 201 })
  .input(WritableVRFSchema)
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVrfs = os
  .route({ method: 'PUT', path: '/ipam/vrfs/', tags: ['ipam'] })
  .input(WritableVRFSchema)
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVrfs = os
  .route({ method: 'DELETE', path: '/ipam/vrfs/', tags: ['ipam'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVrfs = os
  .route({ method: 'PATCH', path: '/ipam/vrfs/', tags: ['ipam'] })
  .input(WritableVRFSchema)
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVrfsId = os
  .route({ method: 'GET', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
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
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVrfsId = os
  .route({ method: 'PUT', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enforce_unique: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Prevent duplicate prefixes/IP addresses within this VRF'),
        ),
      ),
      export_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      import_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      ipaddress_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rd: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
          v.description('Unique route distinguisher (as defined in RFC 4364)'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVrfsId = os
  .route({ method: 'DELETE', path: '/ipam/vrfs/{id}/', tags: ['ipam'], successStatus: 204 })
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

export const patchIpamVrfsId = os
  .route({ method: 'PATCH', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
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
      comments: v.optional(v.string()),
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
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enforce_unique: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Prevent duplicate prefixes/IP addresses within this VRF'),
        ),
      ),
      export_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      import_targets: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      ipaddress_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rd: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
          v.description('Unique route distinguisher (as defined in RFC 4364)'),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
