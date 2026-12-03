import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(v.string()),
      date_added: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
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
      tag: v.optional(v.string()),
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
      rir_id__n: v.optional(v.string()),
      rir__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getIpamAggregatesId = os
  .route({
    method: 'GET',
    path: '/ipam/aggregates/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      prefix: v.string(),
      rir: v.pipe(v.number(), v.integer()),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      prefix: v.string(),
      rir: v.pipe(v.number(), v.integer()),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
    v.object({
      id: v.optional(v.string()),
      dns_name: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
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
      device: v.optional(v.string()),
      device_id: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
      interface: v.optional(v.string()),
      interface_id: v.optional(v.string()),
      assigned_to_interface: v.optional(v.string()),
      status: v.optional(v.string()),
      role: v.optional(v.string()),
      tag: v.optional(v.string()),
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
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      virtual_machine_id__n: v.optional(v.string()),
      virtual_machine__n: v.optional(v.string()),
      interface__n: v.optional(v.string()),
      interface_id__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getIpamIpAddressesId = os
  .route({
    method: 'GET',
    path: '/ipam/ip-addresses/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      dns_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
          v.description('Hostname or FQDN (not case-sensitive)'),
        ),
      ),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      interface: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      nat_outside: v.pipe(v.number(), v.integer()),
      role: v.optional(
        v.pipe(
          v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
          v.description('The functional role of this IP'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
          v.description('The operational status of this IP'),
        ),
      ),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      dns_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
          v.description('Hostname or FQDN (not case-sensitive)'),
        ),
      ),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      interface: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      nat_outside: v.pipe(v.number(), v.integer()),
      role: v.optional(
        v.pipe(
          v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
          v.description('The functional role of this IP'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
          v.description('The operational status of this IP'),
        ),
      ),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.optional(v.string()),
      is_pool: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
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
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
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
      tag: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      vlan_id__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getIpamPrefixesId = os
  .route({
    method: 'GET',
    path: '/ipam/prefixes/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_pool: v.optional(
        v.pipe(
          v.boolean(),
          v.description('All IP addresses within this prefix are considered usable'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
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
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_pool: v.optional(
        v.pipe(
          v.boolean(),
          v.description('All IP addresses within this prefix are considered usable'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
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
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
    description:
      'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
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
  .output(v.array(AvailableIPSchema))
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
    summary: 'A convenience method for returning available child prefixes within a parent.',
    description:
      'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      is_pool: v.optional(
        v.pipe(
          v.boolean(),
          v.description('All IP addresses within this prefix are considered usable'),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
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
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(v.array(AvailablePrefixSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirs = os
  .route({
    method: 'GET',
    path: '/ipam/rirs/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      is_private: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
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

export const getIpamRirsId = os
  .route({
    method: 'GET',
    path: '/ipam/rirs/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      is_private: v.optional(
        v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      is_private: v.optional(
        v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      q: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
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

export const getIpamRolesId = os
  .route({
    method: 'GET',
    path: '/ipam/roles/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      protocol: v.optional(v.string()),
      port: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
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
      protocol__n: v.optional(v.string()),
      port__n: v.optional(v.string()),
      port__lte: v.optional(v.string()),
      port__lt: v.optional(v.string()),
      port__gte: v.optional(v.string()),
      port__gt: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      virtual_machine_id__n: v.optional(v.string()),
      virtual_machine__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getIpamServicesId = os
  .route({
    method: 'GET',
    path: '/ipam/services/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      ipaddresses: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
      port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      protocol: v.picklist(['tcp', 'udp']),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      ipaddresses: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
      port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      protocol: v.picklist(['tcp', 'udp']),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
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
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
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
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(50),
      ),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
    v.object({
      id: v.optional(v.string()),
      vid: v.optional(v.string()),
      name: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      q: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      status: v.optional(v.string()),
      tag: v.optional(v.string()),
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
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getIpamVlansId = os
  .route({
    method: 'GET',
    path: '/ipam/vlans/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      rd: v.optional(v.string()),
      enforce_unique: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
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
      rd__n: v.optional(v.string()),
      rd__ic: v.optional(v.string()),
      rd__nic: v.optional(v.string()),
      rd__iew: v.optional(v.string()),
      rd__niew: v.optional(v.string()),
      rd__isw: v.optional(v.string()),
      rd__nisw: v.optional(v.string()),
      rd__ie: v.optional(v.string()),
      rd__nie: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      tag__n: v.optional(v.string()),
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

export const getIpamVrfsId = os
  .route({
    method: 'GET',
    path: '/ipam/vrfs/{id}/',
    tags: ['ipam'],
    description: 'Call to super to allow for caching',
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enforce_unique: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Prevent duplicate prefixes/IP addresses within this VRF'),
        ),
      ),
      ipaddress_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rd: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
          v.description('Unique route distinguisher (as defined in RFC 4364)'),
        ),
      ),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enforce_unique: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Prevent duplicate prefixes/IP addresses within this VRF'),
        ),
      ),
      ipaddress_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      last_updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rd: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
          v.description('Unique route distinguisher (as defined in RFC 4364)'),
        ),
      ),
      tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
