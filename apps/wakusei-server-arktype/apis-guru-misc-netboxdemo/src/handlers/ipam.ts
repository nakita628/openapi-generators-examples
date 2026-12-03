import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  IPAddressSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  ServiceSchema,
  VLANGroupSchema,
  VLANSchema,
  VRFSchema,
  WritableAggregateSchema,
  WritableIPAddressSchema,
  WritablePrefixSchema,
  WritableServiceSchema,
  WritableVLANGroupSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

export const getIpamAggregates = os
  .route({
    method: 'GET',
    path: '/ipam/aggregates/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'date_added?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'family?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'prefix?': type('string'),
      'rir_id?': type('string'),
      'rir?': type('string'),
      'tag?': type('string'),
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
      'rir_id__n?': type('string'),
      'rir__n?': type('string'),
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
      results: type(AggregateSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamAggregates = os
  .route({ method: 'POST', path: '/ipam/aggregates/', tags: ['ipam'], successStatus: 201 })
  .input(WritableAggregateSchema)
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamAggregatesId = os
  .route({
    method: 'GET',
    path: '/ipam/aggregates/{id}/',
    tags: ['ipam'],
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'date_added?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'family?': type('string'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      prefix: type('string'),
      rir: type('number.integer'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'date_added?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'family?': type('string'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      prefix: type('string'),
      rir: type('number.integer'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpAddresses = os
  .route({
    method: 'GET',
    path: '/ipam/ip-addresses/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'dns_name?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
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
      'device?': type('string'),
      'device_id?': type('string'),
      'virtual_machine_id?': type('string'),
      'virtual_machine?': type('string'),
      'interface?': type('string'),
      'interface_id?': type('string'),
      'assigned_to_interface?': type('string'),
      'status?': type('string'),
      'role?': type('string'),
      'tag?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'virtual_machine_id__n?': type('string'),
      'virtual_machine__n?': type('string'),
      'interface__n?': type('string'),
      'interface_id__n?': type('string'),
      'status__n?': type('string'),
      'role__n?': type('string'),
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
      results: type(IPAddressSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamIpAddresses = os
  .route({ method: 'POST', path: '/ipam/ip-addresses/', tags: ['ipam'], successStatus: 201 })
  .input(WritableIPAddressSchema)
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpAddressesId = os
  .route({
    method: 'GET',
    path: '/ipam/ip-addresses/{id}/',
    tags: ['ipam'],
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'dns_name?': type('string')
        .and(/^[0-9A-Za-z._-]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Hostname or FQDN (not case-sensitive)'),
      'family?': type('string'),
      'interface?': type('number.integer | null'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'nat_inside?': type('number.integer | null').describe(
        'The IP for which this address is the "outside" IP',
      ),
      nat_outside: type('number.integer'),
      'role?': type(
        "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
      ).describe('The functional role of this IP'),
      'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp'").describe(
        'The operational status of this IP',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'dns_name?': type('string')
        .and(/^[0-9A-Za-z._-]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Hostname or FQDN (not case-sensitive)'),
      'family?': type('string'),
      'interface?': type('number.integer | null'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'nat_inside?': type('number.integer | null').describe(
        'The IP for which this address is the "outside" IP',
      ),
      nat_outside: type('number.integer'),
      'role?': type(
        "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
      ).describe('The functional role of this IP'),
      'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp'").describe(
        'The operational status of this IP',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixes = os
  .route({
    method: 'GET',
    path: '/ipam/prefixes/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'is_pool?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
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
      'mask_length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'vrf_id?': type('string'),
      'vrf?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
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
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'vlan_id__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'status__n?': type('string'),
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
      results: type(PrefixSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamPrefixes = os
  .route({ method: 'POST', path: '/ipam/prefixes/', tags: ['ipam'], successStatus: 201 })
  .input(WritablePrefixSchema)
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesId = os
  .route({
    method: 'GET',
    path: '/ipam/prefixes/{id}/',
    tags: ['ipam'],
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'family?': type('string'),
      'is_pool?': type('boolean').describe(
        'All IP addresses within this prefix are considered usable',
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      prefix: type('string').describe('IPv4 or IPv6 network with mask'),
      'role?': type('number.integer | null').describe('The primary function of this prefix'),
      'site?': type('number.integer | null'),
      'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this prefix',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'family?': type('string'),
      'is_pool?': type('boolean').describe(
        'All IP addresses within this prefix are considered usable',
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      prefix: type('string').describe('IPv4 or IPv6 network with mask'),
      'role?': type('number.integer | null').describe('The primary function of this prefix'),
      'site?': type('number.integer | null'),
      'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this prefix',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'vlan?': type('number.integer | null'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailableIps = os
  .route({
    method: 'GET',
    path: '/ipam/prefixes/{id}/available-ips/',
    tags: ['ipam'],
    description:
      'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
  })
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
    description:
      'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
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
  .output(type(AvailableIPSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailablePrefixes = os
  .route({
    method: 'GET',
    path: '/ipam/prefixes/{id}/available-prefixes/',
    tags: ['ipam'],
    summary: 'A convenience method for returning available child prefixes within a parent.',
    description:
      'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
  })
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
    summary: 'A convenience method for returning available child prefixes within a parent.',
    description:
      'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
    successStatus: 201,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'family?': type('string'),
      'is_pool?': type('boolean').describe(
        'All IP addresses within this prefix are considered usable',
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      prefix: type('string').describe('IPv4 or IPv6 network with mask'),
      'role?': type('number.integer | null').describe('The primary function of this prefix'),
      'site?': type('number.integer | null'),
      'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
        'Operational status of this prefix',
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'vlan?': type('number.integer | null'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(type(AvailablePrefixSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirs = os
  .route({
    method: 'GET',
    path: '/ipam/rirs/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'is_private?': type('string'),
      'description?': type('string'),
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
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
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

export const getIpamRirsId = os
  .route({
    method: 'GET',
    path: '/ipam/rirs/{id}/',
    tags: ['ipam'],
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'is_private?': type('boolean').describe('IP space managed by this RIR is considered private'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'is_private?': type('boolean').describe('IP space managed by this RIR is considered private'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRoles = os
  .route({
    method: 'GET',
    path: '/ipam/roles/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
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

export const getIpamRolesId = os
  .route({
    method: 'GET',
    path: '/ipam/roles/{id}/',
    tags: ['ipam'],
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'prefix_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'prefix_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'vlan_count?': type('number.integer'),
      'weight?': type('number.integer >= 0 & number.integer <= 32767'),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServices = os
  .route({
    method: 'GET',
    path: '/ipam/services/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'protocol?': type('string'),
      'port?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'virtual_machine_id?': type('string'),
      'virtual_machine?': type('string'),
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
      'protocol__n?': type('string'),
      'port__n?': type('string'),
      'port__lte?': type('string'),
      'port__lt?': type('string'),
      'port__gte?': type('string'),
      'port__gt?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'virtual_machine_id__n?': type('string'),
      'virtual_machine__n?': type('string'),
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
      results: type(ServiceSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamServices = os
  .route({ method: 'POST', path: '/ipam/services/', tags: ['ipam'], successStatus: 201 })
  .input(WritableServiceSchema)
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServicesId = os
  .route({
    method: 'GET',
    path: '/ipam/services/{id}/',
    tags: ['ipam'],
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'ipaddresses?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      port: type('number.integer >= 1 & number.integer <= 65535'),
      protocol: type("'tcp' | 'udp'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'ipaddresses?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      port: type('number.integer >= 1 & number.integer <= 65535'),
      protocol: type("'tcp' | 'udp'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'virtual_machine?': type('number.integer | null'),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroups = os
  .route({
    method: 'GET',
    path: '/ipam/vlan-groups/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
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
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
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
  .input(WritableVLANGroupSchema)
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroupsId = os
  .route({
    method: 'GET',
    path: '/ipam/vlan-groups/{id}/',
    tags: ['ipam'],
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'site?': type('number.integer | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'site?': type('number.integer | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'vlan_count?': type('number.integer'),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlans = os
  .route({
    method: 'GET',
    path: '/ipam/vlans/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'vid?': type('string'),
      'name?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'status?': type('string'),
      'tag?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'status__n?': type('string'),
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
      results: type(VLANSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVlans = os
  .route({ method: 'POST', path: '/ipam/vlans/', tags: ['ipam'], successStatus: 201 })
  .input(WritableVLANSchema)
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlansId = os
  .route({
    method: 'GET',
    path: '/ipam/vlans/{id}/',
    tags: ['ipam'],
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display_name?': type('string'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'prefix_count?': type('number.integer'),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'active' | 'reserved' | 'deprecated'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display_name?': type('string'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'prefix_count?': type('number.integer'),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'active' | 'reserved' | 'deprecated'"),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      vid: type('number.integer >= 1 & number.integer <= 4094'),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVrfs = os
  .route({
    method: 'GET',
    path: '/ipam/vrfs/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'rd?': type('string'),
      'enforce_unique?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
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
      'rd__n?': type('string'),
      'rd__ic?': type('string'),
      'rd__nic?': type('string'),
      'rd__iew?': type('string'),
      'rd__niew?': type('string'),
      'rd__isw?': type('string'),
      'rd__nisw?': type('string'),
      'rd__ie?': type('string'),
      'rd__nie?': type('string'),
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
      results: type(VRFSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVrfs = os
  .route({ method: 'POST', path: '/ipam/vrfs/', tags: ['ipam'], successStatus: 201 })
  .input(WritableVRFSchema)
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVrfsId = os
  .route({
    method: 'GET',
    path: '/ipam/vrfs/{id}/',
    tags: ['ipam'],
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display_name?': type('string'),
      'enforce_unique?': type('boolean').describe(
        'Prevent duplicate prefixes/IP addresses within this VRF',
      ),
      'ipaddress_count?': type('number.integer'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'prefix_count?': type('number.integer'),
      'rd?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
        ),
      )
        .or('null')
        .describe('Unique route distinguisher (as defined in RFC 4364)'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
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
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display_name?': type('string'),
      'enforce_unique?': type('boolean').describe(
        'Prevent duplicate prefixes/IP addresses within this VRF',
      ),
      'ipaddress_count?': type('number.integer'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'prefix_count?': type('number.integer'),
      'rd?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
        ),
      )
        .or('null')
        .describe('Unique route distinguisher (as defined in RFC 4364)'),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
