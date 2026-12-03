import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string'),
      'date_added?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'family?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'prefix?': type('string'),
      'rir_id?': type('string'),
      'rir?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'date_added__n?': type('string'),
      'date_added__lte?': type('string'),
      'date_added__lt?': type('string'),
      'date_added__gte?': type('string'),
      'date_added__gt?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'rir_id__n?': type('string'),
      'rir__n?': type('string'),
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
      results: type(AggregateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAggregatesId = os
  .route({ method: 'PUT', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'date_added?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'family?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      prefix: type('string'),
      rir: type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAggregatesId = os
  .route({ method: 'DELETE', path: '/ipam/aggregates/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamAggregatesId = os
  .route({ method: 'PATCH', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'date_added?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'family?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      prefix: type('string'),
      rir: type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamAsns = os
  .route({ method: 'GET', path: '/ipam/asns/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'asn?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'rir_id?': type('string'),
      'rir?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'asn__n?': type('string'),
      'asn__lte?': type('string'),
      'asn__lt?': type('string'),
      'asn__gte?': type('string'),
      'asn__gt?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'rir_id__n?': type('string'),
      'rir__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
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
      results: type(ASNSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAsnsId = os
  .route({ method: 'PUT', path: '/ipam/asns/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
        '32-bit autonomous system number',
      ),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'provider_count?': type('number.integer'),
      rir: type('number.integer'),
      'site_count?': type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAsnsId = os
  .route({ method: 'DELETE', path: '/ipam/asns/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamAsnsId = os
  .route({ method: 'PATCH', path: '/ipam/asns/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
        '32-bit autonomous system number',
      ),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'provider_count?': type('number.integer'),
      rir: type('number.integer'),
      'site_count?': type('number.integer'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroupAssignments = os
  .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'group_id?': type('string'),
      'interface_type?': type('string'),
      'interface_id?': type('string'),
      'priority?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'device?': type('string'),
      'device_id?': type('string'),
      'virtual_machine?': type('string'),
      'virtual_machine_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'group_id__n?': type('string'),
      'interface_type__n?': type('string'),
      'interface_id__n?': type('string'),
      'interface_id__lte?': type('string'),
      'interface_id__lt?': type('string'),
      'interface_id__gte?': type('string'),
      'interface_id__gt?': type('string'),
      'priority__n?': type('string'),
      'priority__lte?': type('string'),
      'priority__lt?': type('string'),
      'priority__gte?': type('string'),
      'priority__gt?': type('string'),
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
      results: type(FHRPGroupAssignmentSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupAssignmentsId = os
  .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      group: type('number.integer'),
      'interface?': type({}),
      interface_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      interface_type: type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      priority: type('number.integer >= 0 & number.integer <= 255'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamFhrpGroupAssignmentsId = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'display?': type('string'),
      group: type('number.integer'),
      'interface?': type({}),
      interface_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      interface_type: type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      priority: type('number.integer >= 0 & number.integer <= 255'),
      'url?': type('string.url'),
    }),
  )
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroups = os
  .route({ method: 'GET', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'group_id?': type('string'),
      'name?': type('string'),
      'auth_key?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'protocol?': type('string'),
      'auth_type?': type('string'),
      'related_ip?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'group_id__n?': type('string'),
      'group_id__lte?': type('string'),
      'group_id__lt?': type('string'),
      'group_id__gte?': type('string'),
      'group_id__gt?': type('string'),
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
      'auth_key__n?': type('string'),
      'auth_key__ic?': type('string'),
      'auth_key__nic?': type('string'),
      'auth_key__iew?': type('string'),
      'auth_key__niew?': type('string'),
      'auth_key__isw?': type('string'),
      'auth_key__nisw?': type('string'),
      'auth_key__ie?': type('string'),
      'auth_key__nie?': type('string'),
      'auth_key__empty?': type('string'),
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
      'tag__n?': type('string'),
      'protocol__n?': type('string'),
      'auth_type__n?': type('string'),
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
      results: type(FHRPGroupSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupsId = os
  .route({ method: 'PUT', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'auth_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'auth_type?': type("'plaintext' | 'md5'"),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      group_id: type('number.integer >= 0 & number.integer <= 32767'),
      'ip_addresses?': type(NestedIPAddressSchema).array(),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      protocol: type("'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamFhrpGroupsId = os
  .route({ method: 'DELETE', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamFhrpGroupsId = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'auth_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'auth_type?': type("'plaintext' | 'md5'"),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      group_id: type('number.integer >= 0 & number.integer <= 32767'),
      'ip_addresses?': type(NestedIPAddressSchema).array(),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      protocol: type("'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpAddresses = os
  .route({ method: 'GET', path: '/ipam/ip-addresses/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'dns_name?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'family?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'parent?': type('string'),
      'address?': type('string'),
      'mask_length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vrf_id?': type('string'),
      'vrf?': type('string'),
      'present_in_vrf_id?': type('string'),
      'present_in_vrf?': type('string'),
      'device?': type('string'),
      'device_id?': type('string'),
      'virtual_machine?': type('string'),
      'virtual_machine_id?': type('string'),
      'interface?': type('string'),
      'interface_id?': type('string'),
      'vminterface?': type('string'),
      'vminterface_id?': type('string'),
      'fhrpgroup_id?': type('string'),
      'assigned_to_interface?': type('string'),
      'status?': type('string'),
      'role?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'dns_name__n?': type('string'),
      'dns_name__ic?': type('string'),
      'dns_name__nic?': type('string'),
      'dns_name__iew?': type('string'),
      'dns_name__niew?': type('string'),
      'dns_name__isw?': type('string'),
      'dns_name__nisw?': type('string'),
      'dns_name__ie?': type('string'),
      'dns_name__nie?': type('string'),
      'dns_name__empty?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'interface__n?': type('string'),
      'interface_id__n?': type('string'),
      'vminterface__n?': type('string'),
      'vminterface_id__n?': type('string'),
      'fhrpgroup_id__n?': type('string'),
      'status__n?': type('string'),
      'role__n?': type('string'),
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
      results: type(IPAddressSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpAddressesId = os
  .route({ method: 'PUT', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      address: type('string').describe('IPv4 or IPv6 address (with mask)'),
      'assigned_object?': type({}),
      'assigned_object_id?': type(
        'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
      ),
      'assigned_object_type?': type('string | null'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'dns_name?': type('string')
        .and(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Hostname or FQDN (not case-sensitive)'),
      'family?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'nat_inside?': type('number.integer | null').describe(
        'The IP for which this address is the "outside" IP',
      ),
      'nat_outside?': type(NestedIPAddressSchema).array(),
      'role?': type(
        "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
      ).describe('The functional role of this IP'),
      'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp' | 'slaac'").describe(
        'The operational status of this IP',
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpAddressesId = os
  .route({ method: 'DELETE', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamIpAddressesId = os
  .route({ method: 'PATCH', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      address: type('string').describe('IPv4 or IPv6 address (with mask)'),
      'assigned_object?': type({}),
      'assigned_object_id?': type(
        'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
      ),
      'assigned_object_type?': type('string | null'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'dns_name?': type('string')
        .and(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Hostname or FQDN (not case-sensitive)'),
      'family?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'nat_inside?': type('number.integer | null').describe(
        'The IP for which this address is the "outside" IP',
      ),
      'nat_outside?': type(NestedIPAddressSchema).array(),
      'role?': type(
        "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
      ).describe('The functional role of this IP'),
      'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp' | 'slaac'").describe(
        'The operational status of this IP',
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRanges = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'description?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'family?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'start_address?': type('string'),
      'end_address?': type('string'),
      'contains?': type('string'),
      'vrf_id?': type('string'),
      'vrf?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'status?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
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
      'tag__n?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'status__n?': type('string'),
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
      results: type(IPRangeSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpRangesId = os
  .route({ method: 'PUT', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'children?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      end_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
      'family?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'role?': type('number.integer | null').describe('The primary function of this range'),
      'size?': type('number.integer'),
      start_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
      'status?': type("'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this range',
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpRangesId = os
  .route({ method: 'DELETE', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamIpRangesId = os
  .route({ method: 'PATCH', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'children?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      end_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
      'family?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'role?': type('number.integer | null').describe('The primary function of this range'),
      'size?': type('number.integer'),
      start_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
      'status?': type("'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this range',
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRangesIdAvailableIps = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/available-ips/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AvailableIPSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamIpRangesIdAvailableIps = os
  .route({
    method: 'POST',
    path: '/ipam/ip-ranges/{id}/available-ips/',
    tags: ['ipam'],
    successStatus: 201,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'address?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'family?': type('number.integer'),
    }),
  )
  .output(type(IPAddressSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpnTerminations = os
  .route({ method: 'GET', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'assigned_object_type_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'l2vpn_id?': type('string'),
      'l2vpn?': type('string'),
      'region?': type('string'),
      'region_id?': type('string'),
      'site?': type('string'),
      'site_id?': type('string'),
      'device?': type('string'),
      'device_id?': type('string'),
      'virtual_machine?': type('string'),
      'virtual_machine_id?': type('string'),
      'interface?': type('string'),
      'interface_id?': type('string'),
      'vminterface?': type('string'),
      'vminterface_id?': type('string'),
      'vlan?': type('string'),
      'vlan_vid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_id?': type('string'),
      'assigned_object_type?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'assigned_object_type_id__n?': type('string'),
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
      'tag__n?': type('string'),
      'l2vpn_id__n?': type('string'),
      'l2vpn__n?': type('string'),
      'device__n?': type('string'),
      'device_id__n?': type('string'),
      'virtual_machine__n?': type('string'),
      'virtual_machine_id__n?': type('string'),
      'interface__n?': type('string'),
      'interface_id__n?': type('string'),
      'vminterface__n?': type('string'),
      'vminterface_id__n?': type('string'),
      'vlan__n?': type('string'),
      'vlan_vid__n?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_id__n?': type('string'),
      'assigned_object_type__n?': type('string'),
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
      results: type(L2VPNTerminationSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnTerminationsId = os
  .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'assigned_object?': type({}),
      assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      assigned_object_type: type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'display?': type('string'),
      l2vpn: type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamL2vpnTerminationsId = os
  .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'assigned_object?': type({}),
      assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
      assigned_object_type: type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'display?': type('string'),
      l2vpn: type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpns = os
  .route({ method: 'GET', path: '/ipam/l2vpns/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'identifier?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'type?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'import_target_id?': type('string'),
      'import_target?': type('string'),
      'export_target_id?': type('string'),
      'export_target?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'identifier__n?': type('string'),
      'identifier__lte?': type('string'),
      'identifier__lt?': type('string'),
      'identifier__gte?': type('string'),
      'identifier__gt?': type('string'),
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
      'type__n?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'import_target_id__n?': type('string'),
      'import_target__n?': type('string'),
      'export_target_id__n?': type('string'),
      'export_target__n?': type('string'),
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
      results: type(L2VPNSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnsId = os
  .route({ method: 'PUT', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'export_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'identifier?': type(
        'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
      ),
      'import_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      type: type(
        "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
      ),
      'url?': type('string.url'),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamL2vpnsId = os
  .route({ method: 'DELETE', path: '/ipam/l2vpns/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamL2vpnsId = os
  .route({ method: 'PATCH', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'export_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'identifier?': type(
        'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
      ),
      'import_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      type: type(
        "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
      ),
      'url?': type('string.url'),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixes = os
  .route({ method: 'GET', path: '/ipam/prefixes/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'is_pool?': type('string'),
      'mark_utilized?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'family?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'prefix?': type('string'),
      'within?': type('string'),
      'within_include?': type('string'),
      'contains?': type('string'),
      'depth?': type('string'),
      'children?': type('string'),
      'mask_length?': type('string'),
      'mask_length__gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'mask_length__lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vrf_id?': type('string'),
      'vrf?': type('string'),
      'present_in_vrf_id?': type('string'),
      'present_in_vrf?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'vlan_id?': type('string'),
      'vlan_vid?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'role_id?': type('string'),
      'role?': type('string'),
      'status?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'depth__n?': type('string'),
      'depth__lte?': type('string'),
      'depth__lt?': type('string'),
      'depth__gte?': type('string'),
      'depth__gt?': type('string'),
      'children__n?': type('string'),
      'children__lte?': type('string'),
      'children__lt?': type('string'),
      'children__gte?': type('string'),
      'children__gt?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'vlan_id__n?': type('string'),
      'vlan_vid__n?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vlan_vid__gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'status__n?': type('string'),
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
      results: type(PrefixSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamPrefixesId = os
  .route({ method: 'PUT', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'children?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'family?': type('string'),
      'is_pool?': type('boolean').describe(
        'All IP addresses within this prefix are considered usable',
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mark_utilized?': type('boolean').describe('Treat as 100% utilized'),
      prefix: type('string').describe('IPv4 or IPv6 network with mask'),
      'role?': type('number.integer | null').describe('The primary function of this prefix'),
      'site?': type('number.integer | null'),
      'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this prefix',
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vlan?': type('number.integer | null'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamPrefixesId = os
  .route({ method: 'DELETE', path: '/ipam/prefixes/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamPrefixesId = os
  .route({ method: 'PATCH', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
      'children?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'family?': type('string'),
      'is_pool?': type('boolean').describe(
        'All IP addresses within this prefix are considered usable',
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mark_utilized?': type('boolean').describe('Treat as 100% utilized'),
      prefix: type('string').describe('IPv4 or IPv6 network with mask'),
      'role?': type('number.integer | null').describe('The primary function of this prefix'),
      'site?': type('number.integer | null'),
      'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this prefix',
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vlan?': type('number.integer | null'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailableIps = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-ips/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AvailableIPSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamPrefixesIdAvailableIps = os
  .route({
    method: 'POST',
    path: '/ipam/prefixes/{id}/available-ips/',
    tags: ['ipam'],
    successStatus: 201,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'address?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'family?': type('number.integer'),
    }),
  )
  .output(type(IPAddressSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailablePrefixes = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-prefixes/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AvailablePrefixSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamPrefixesIdAvailablePrefixes = os
  .route({
    method: 'POST',
    path: '/ipam/prefixes/{id}/available-prefixes/',
    tags: ['ipam'],
    successStatus: 201,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      prefix_length: type('number.integer'),
    }),
  )
  .output(type(PrefixSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirs = os
  .route({ method: 'GET', path: '/ipam/rirs/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'is_private?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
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
      results: type(RIRSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRirsId = os
  .route({ method: 'PUT', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregate_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'is_private?': type('boolean').describe('IP space managed by this RIR is considered private'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRirsId = os
  .route({ method: 'DELETE', path: '/ipam/rirs/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRirsId = os
  .route({ method: 'PATCH', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregate_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'is_private?': type('boolean').describe('IP space managed by this RIR is considered private'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRoles = os
  .route({ method: 'GET', path: '/ipam/roles/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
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
      results: type(RoleSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRolesId = os
  .route({ method: 'PUT', path: '/ipam/roles/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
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
      'prefix_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'vlan_count?': type('number.integer'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRolesId = os
  .route({ method: 'DELETE', path: '/ipam/roles/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRolesId = os
  .route({ method: 'PATCH', path: '/ipam/roles/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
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
      'prefix_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'vlan_count?': type('number.integer'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRouteTargets = os
  .route({ method: 'GET', path: '/ipam/route-targets/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'importing_vrf_id?': type('string'),
      'importing_vrf?': type('string'),
      'exporting_vrf_id?': type('string'),
      'exporting_vrf?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'importing_vrf_id__n?': type('string'),
      'importing_vrf__n?': type('string'),
      'exporting_vrf_id__n?': type('string'),
      'exporting_vrf__n?': type('string'),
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
      results: type(RouteTargetSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRouteTargetsId = os
  .route({ method: 'PUT', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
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
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
        .describe('Route target value (formatted in accordance with RFC 4360)'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRouteTargetsId = os
  .route({ method: 'PATCH', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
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
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
        .describe('Route target value (formatted in accordance with RFC 4360)'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServiceTemplates = os
  .route({ method: 'GET', path: '/ipam/service-templates/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
      'protocol__n?': type('string'),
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
      results: type(ServiceTemplateSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServiceTemplatesId = os
  .route({ method: 'PUT', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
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
      ports: type('number.integer >= 1 & number.integer <= 65535').array(),
      protocol: type("'tcp' | 'udp' | 'sctp'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamServiceTemplatesId = os
  .route({ method: 'PATCH', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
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
      ports: type('number.integer >= 1 & number.integer <= 65535').array(),
      protocol: type("'tcp' | 'udp' | 'sctp'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServices = os
  .route({ method: 'GET', path: '/ipam/services/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_machine_id?': type('string'),
      'virtual_machine?': type('string'),
      'ipaddress_id?': type('string'),
      'ipaddress?': type('string'),
      'port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
      'protocol__n?': type('string'),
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
      'tag__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_machine_id__n?': type('string'),
      'virtual_machine__n?': type('string'),
      'ipaddress_id__n?': type('string'),
      'ipaddress__n?': type('string'),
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
      results: type(ServiceSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServicesId = os
  .route({ method: 'PUT', path: '/ipam/services/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'display?': type('string'),
      'ipaddresses?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ports: type('number.integer >= 1 & number.integer <= 65535').array(),
      protocol: type("'tcp' | 'udp' | 'sctp'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'virtual_machine?': type('number.integer | null'),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamServicesId = os
  .route({ method: 'DELETE', path: '/ipam/services/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamServicesId = os
  .route({ method: 'PATCH', path: '/ipam/services/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'display?': type('string'),
      'ipaddresses?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ports: type('number.integer >= 1 & number.integer <= 65535').array(),
      protocol: type("'tcp' | 'udp' | 'sctp'"),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'virtual_machine?': type('number.integer | null'),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroups = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'min_vid?': type('string'),
      'max_vid?': type('string'),
      'description?': type('string'),
      'scope_id?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'scope_type?': type('string'),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sitegroup?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'site?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'location?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'rack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'clustergroup?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cluster?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
      'min_vid__n?': type('string'),
      'min_vid__lte?': type('string'),
      'min_vid__lt?': type('string'),
      'min_vid__gte?': type('string'),
      'min_vid__gt?': type('string'),
      'max_vid__n?': type('string'),
      'max_vid__lte?': type('string'),
      'max_vid__lt?': type('string'),
      'max_vid__gte?': type('string'),
      'max_vid__gt?': type('string'),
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
      'scope_id__n?': type('string'),
      'scope_id__lte?': type('string'),
      'scope_id__lt?': type('string'),
      'scope_id__gte?': type('string'),
      'scope_id__gt?': type('string'),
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
      'tag__n?': type('string'),
      'scope_type__n?': type('string'),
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
      results: type(VLANGroupSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlanGroupsId = os
  .route({ method: 'PUT', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'max_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
        'Highest permissible ID of a child VLAN',
      ),
      'min_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
        'Lowest permissible ID of a child VLAN',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'scope?': type({}),
      'scope_id?': type('number.integer | null'),
      'scope_type?': type('string | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'vlan_count?': type('number.integer'),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlanGroupsId = os
  .route({ method: 'DELETE', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVlanGroupsId = os
  .route({ method: 'PATCH', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'max_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
        'Highest permissible ID of a child VLAN',
      ),
      'min_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
        'Lowest permissible ID of a child VLAN',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'scope?': type({}),
      'scope_id?': type('number.integer | null'),
      'scope_type?': type('string | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'vlan_count?': type('number.integer'),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroupsIdAvailableVlans = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/available-vlans/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(AvailableVLANSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVlanGroupsIdAvailableVlans = os
  .route({
    method: 'POST',
    path: '/ipam/vlan-groups/{id}/available-vlans/',
    tags: ['ipam'],
    successStatus: 201,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'active' | 'reserved' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
    }),
  )
  .output(type(VLANSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlans = os
  .route({ method: 'GET', path: '/ipam/vlans/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'vid?': type('string'),
      'name?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'status?': type('string'),
      'available_on_device?': type('string'),
      'available_on_virtualmachine?': type('string'),
      'l2vpn_id?': type('string'),
      'l2vpn?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'vid__n?': type('string'),
      'vid__lte?': type('string'),
      'vid__lt?': type('string'),
      'vid__gte?': type('string'),
      'vid__gt?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'status__n?': type('string'),
      'l2vpn_id__n?': type('string'),
      'l2vpn__n?': type('string'),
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
      results: type(VLANSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlansId = os
  .route({ method: 'PUT', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'group?': type('number.integer | null'),
      'l2vpn_termination?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'prefix_count?': type('number.integer'),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'active' | 'reserved' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      vid: type('number.integer >= 1 & number.integer <= 4094'),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlansId = os
  .route({ method: 'DELETE', path: '/ipam/vlans/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVlansId = os
  .route({ method: 'PATCH', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'group?': type('number.integer | null'),
      'l2vpn_termination?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'prefix_count?': type('number.integer'),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'active' | 'reserved' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      vid: type('number.integer >= 1 & number.integer <= 4094'),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVrfs = os
  .route({ method: 'GET', path: '/ipam/vrfs/', tags: ['ipam'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'rd?': type('string'),
      'enforce_unique?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'import_target_id?': type('string'),
      'import_target?': type('string'),
      'export_target_id?': type('string'),
      'export_target?': type('string'),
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
      'rd__n?': type('string'),
      'rd__ic?': type('string'),
      'rd__nic?': type('string'),
      'rd__iew?': type('string'),
      'rd__niew?': type('string'),
      'rd__isw?': type('string'),
      'rd__nisw?': type('string'),
      'rd__ie?': type('string'),
      'rd__nie?': type('string'),
      'rd__empty?': type('string'),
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
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'import_target_id__n?': type('string'),
      'import_target__n?': type('string'),
      'export_target_id__n?': type('string'),
      'export_target__n?': type('string'),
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
      results: type(VRFSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVrfsId = os
  .route({ method: 'PUT', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enforce_unique?': type('boolean').describe(
        'Prevent duplicate prefixes/IP addresses within this VRF',
      ),
      'export_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'import_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'ipaddress_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'prefix_count?': type('number.integer'),
      'rd?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
        ),
      )
        .or('null')
        .describe('Unique route distinguisher (as defined in RFC 4364)'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVrfsId = os
  .route({ method: 'DELETE', path: '/ipam/vrfs/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVrfsId = os
  .route({ method: 'PATCH', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enforce_unique?': type('boolean').describe(
        'Prevent duplicate prefixes/IP addresses within this VRF',
      ),
      'export_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'import_targets?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'ipaddress_count?': type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'prefix_count?': type('number.integer'),
      'rd?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
        ),
      )
        .or('null')
        .describe('Unique route distinguisher (as defined in RFC 4364)'),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
