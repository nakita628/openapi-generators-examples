import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string().exactOptional(),
      date_added: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      family: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      prefix: z.string().exactOptional(),
      rir_id: z.string().exactOptional(),
      rir: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      date_added__n: z.string().exactOptional(),
      date_added__lte: z.string().exactOptional(),
      date_added__lt: z.string().exactOptional(),
      date_added__gte: z.string().exactOptional(),
      date_added__gt: z.string().exactOptional(),
      rir_id__n: z.string().exactOptional(),
      rir__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(AggregateSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAggregatesId = os
  .route({ method: 'PUT', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      date_added: z.iso.date().nullable().exactOptional(),
      description: z.string().max(200).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      prefix: z.string(),
      rir: z.int(),
      tags: z.array(z.string().min(1)).exactOptional(),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAggregatesId = os
  .route({ method: 'DELETE', path: '/ipam/aggregates/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamAggregatesId = os
  .route({ method: 'PATCH', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      date_added: z.iso.date().nullable().exactOptional(),
      description: z.string().max(200).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      prefix: z.string(),
      rir: z.int(),
      tags: z.array(z.string().min(1)).exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      dns_name: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      family: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      parent: z.string().exactOptional(),
      address: z.string().exactOptional(),
      mask_length: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vrf_id: z.string().exactOptional(),
      vrf: z.string().exactOptional(),
      device: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      interface: z.string().exactOptional(),
      interface_id: z.string().exactOptional(),
      assigned_to_interface: z.string().exactOptional(),
      status: z.string().exactOptional(),
      role: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      dns_name__n: z.string().exactOptional(),
      dns_name__ic: z.string().exactOptional(),
      dns_name__nic: z.string().exactOptional(),
      dns_name__iew: z.string().exactOptional(),
      dns_name__niew: z.string().exactOptional(),
      dns_name__isw: z.string().exactOptional(),
      dns_name__nisw: z.string().exactOptional(),
      dns_name__ie: z.string().exactOptional(),
      dns_name__nie: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
      virtual_machine_id__n: z.string().exactOptional(),
      virtual_machine__n: z.string().exactOptional(),
      interface__n: z.string().exactOptional(),
      interface_id__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(IPAddressSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpAddressesId = os
  .route({ method: 'PUT', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      dns_name: z
        .string()
        .regex(/^[0-9A-Za-z._-]+$/)
        .max(255)
        .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
        .exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      interface: z.int().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      nat_inside: z
        .int()
        .nullable()
        .meta({ description: 'The IP for which this address is the "outside" IP' })
        .exactOptional(),
      nat_outside: z.int(),
      role: z
        .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
        .meta({ description: 'The functional role of this IP' })
        .exactOptional(),
      status: z
        .enum(['active', 'reserved', 'deprecated', 'dhcp'])
        .meta({ description: 'The operational status of this IP' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpAddressesId = os
  .route({ method: 'DELETE', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamIpAddressesId = os
  .route({ method: 'PATCH', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      dns_name: z
        .string()
        .regex(/^[0-9A-Za-z._-]+$/)
        .max(255)
        .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
        .exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      interface: z.int().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      nat_inside: z
        .int()
        .nullable()
        .meta({ description: 'The IP for which this address is the "outside" IP' })
        .exactOptional(),
      nat_outside: z.int(),
      role: z
        .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
        .meta({ description: 'The functional role of this IP' })
        .exactOptional(),
      status: z
        .enum(['active', 'reserved', 'deprecated', 'dhcp'])
        .meta({ description: 'The operational status of this IP' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vrf: z.int().nullable().exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      is_pool: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      family: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      prefix: z.string().exactOptional(),
      within: z.string().exactOptional(),
      within_include: z.string().exactOptional(),
      contains: z.string().exactOptional(),
      mask_length: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vrf_id: z.string().exactOptional(),
      vrf: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      vlan_id: z.string().exactOptional(),
      vlan_vid: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      status: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      vlan_id__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(PrefixSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamPrefixesId = os
  .route({ method: 'PUT', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      is_pool: z
        .boolean()
        .meta({ description: 'All IP addresses within this prefix are considered usable' })
        .exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
      role: z
        .int()
        .nullable()
        .meta({ description: 'The primary function of this prefix' })
        .exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['container', 'active', 'reserved', 'deprecated'])
        .meta({ description: 'Operational status of this prefix' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vlan: z.int().nullable().exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamPrefixesId = os
  .route({ method: 'DELETE', path: '/ipam/prefixes/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamPrefixesId = os
  .route({ method: 'PATCH', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      is_pool: z
        .boolean()
        .meta({ description: 'All IP addresses within this prefix are considered usable' })
        .exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
      role: z
        .int()
        .nullable()
        .meta({ description: 'The primary function of this prefix' })
        .exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['container', 'active', 'reserved', 'deprecated'])
        .meta({ description: 'Operational status of this prefix' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vlan: z.int().nullable().exactOptional(),
      vrf: z.int().nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AvailableIPSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      family: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(z.array(AvailableIPSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AvailablePrefixSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      is_pool: z
        .boolean()
        .meta({ description: 'All IP addresses within this prefix are considered usable' })
        .exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
      role: z
        .int()
        .nullable()
        .meta({ description: 'The primary function of this prefix' })
        .exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['container', 'active', 'reserved', 'deprecated'])
        .meta({ description: 'Operational status of this prefix' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vlan: z.int().nullable().exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(z.array(AvailablePrefixSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirs = os
  .route({
    method: 'GET',
    path: '/ipam/rirs/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      is_private: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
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
      results: z.array(RIRSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRirsId = os
  .route({ method: 'PUT', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      is_private: z
        .boolean()
        .meta({ description: 'IP space managed by this RIR is considered private' })
        .exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRirsId = os
  .route({ method: 'DELETE', path: '/ipam/rirs/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRirsId = os
  .route({ method: 'PATCH', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      is_private: z
        .boolean()
        .meta({ description: 'IP space managed by this RIR is considered private' })
        .exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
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
      results: z.array(RoleSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRolesId = os
  .route({ method: 'PUT', path: '/ipam/roles/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamRolesId = os
  .route({ method: 'DELETE', path: '/ipam/roles/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRolesId = os
  .route({ method: 'PATCH', path: '/ipam/roles/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      protocol: z.string().exactOptional(),
      port: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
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
      protocol__n: z.string().exactOptional(),
      port__n: z.string().exactOptional(),
      port__lte: z.string().exactOptional(),
      port__lt: z.string().exactOptional(),
      port__gte: z.string().exactOptional(),
      port__gt: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_machine_id__n: z.string().exactOptional(),
      virtual_machine__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(ServiceSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServicesId = os
  .route({ method: 'PUT', path: '/ipam/services/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      ipaddresses: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(30),
      port: z.int().min(1).max(65535),
      protocol: z.enum(['tcp', 'udp']),
      tags: z.array(z.string().min(1)).exactOptional(),
      virtual_machine: z.int().nullable().exactOptional(),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamServicesId = os
  .route({ method: 'DELETE', path: '/ipam/services/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamServicesId = os
  .route({ method: 'PATCH', path: '/ipam/services/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      ipaddresses: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(30),
      port: z.int().min(1).max(65535),
      protocol: z.enum(['tcp', 'udp']),
      tags: z.array(z.string().min(1)).exactOptional(),
      virtual_machine: z.int().nullable().exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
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
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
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
      results: z.array(VLANGroupSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlanGroupsId = os
  .route({ method: 'PUT', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      site: z.int().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlanGroupsId = os
  .route({ method: 'DELETE', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVlanGroupsId = os
  .route({ method: 'PATCH', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      site: z.int().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.string().exactOptional(),
      vid: z.string().exactOptional(),
      name: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      status: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      vid__n: z.string().exactOptional(),
      vid__lte: z.string().exactOptional(),
      vid__lt: z.string().exactOptional(),
      vid__gte: z.string().exactOptional(),
      vid__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(VLANSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVlansId = os
  .route({ method: 'PUT', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display_name: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(64),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vid: z.int().min(1).max(4094),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVlansId = os
  .route({ method: 'DELETE', path: '/ipam/vlans/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVlansId = os
  .route({ method: 'PATCH', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display_name: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(64),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vid: z.int().min(1).max(4094),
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      rd: z.string().exactOptional(),
      enforce_unique: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      rd__n: z.string().exactOptional(),
      rd__ic: z.string().exactOptional(),
      rd__nic: z.string().exactOptional(),
      rd__iew: z.string().exactOptional(),
      rd__niew: z.string().exactOptional(),
      rd__isw: z.string().exactOptional(),
      rd__nisw: z.string().exactOptional(),
      rd__ie: z.string().exactOptional(),
      rd__nie: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(VRFSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamVrfsId = os
  .route({ method: 'PUT', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display_name: z.string().meta({ readOnly: true }).exactOptional(),
      enforce_unique: z
        .boolean()
        .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
        .exactOptional(),
      ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(50),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rd: z
        .string()
        .max(21)
        .nullable()
        .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamVrfsId = os
  .route({ method: 'DELETE', path: '/ipam/vrfs/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamVrfsId = os
  .route({ method: 'PATCH', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display_name: z.string().meta({ readOnly: true }).exactOptional(),
      enforce_unique: z
        .boolean()
        .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
        .exactOptional(),
      ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(50),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rd: z
        .string()
        .max(21)
        .nullable()
        .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
