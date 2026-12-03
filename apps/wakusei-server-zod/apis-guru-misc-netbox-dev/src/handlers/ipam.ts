import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string().exactOptional(),
      date_added: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      rir_id__n: z.string().exactOptional(),
      rir__n: z.string().exactOptional(),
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
      results: z.array(AggregateSchema),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      date_added: z.iso.date().nullable().exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      prefix: z.string(),
      rir: z.int(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      date_added: z.iso.date().nullable().exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      prefix: z.string(),
      rir: z.int(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(AggregateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamAsns = os
  .route({ method: 'GET', path: '/ipam/asns/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      asn: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      rir_id: z.string().exactOptional(),
      rir: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      asn__n: z.string().exactOptional(),
      asn__lte: z.string().exactOptional(),
      asn__lt: z.string().exactOptional(),
      asn__gte: z.string().exactOptional(),
      asn__gt: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      rir_id__n: z.string().exactOptional(),
      rir__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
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
      results: z.array(ASNSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamAsnsId = os
  .route({ method: 'PUT', path: '/ipam/asns/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asn: z.int().min(1).max(4294967295).meta({ description: '32-bit autonomous system number' }),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      provider_count: z.int().meta({ readOnly: true }).exactOptional(),
      rir: z.int(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamAsnsId = os
  .route({ method: 'DELETE', path: '/ipam/asns/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamAsnsId = os
  .route({ method: 'PATCH', path: '/ipam/asns/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      asn: z.int().min(1).max(4294967295).meta({ description: '32-bit autonomous system number' }),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      provider_count: z.int().meta({ readOnly: true }).exactOptional(),
      rir: z.int(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ASNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroupAssignments = os
  .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      interface_type: z.string().exactOptional(),
      interface_id: z.string().exactOptional(),
      priority: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      device: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      interface_type__n: z.string().exactOptional(),
      interface_id__n: z.string().exactOptional(),
      interface_id__lte: z.string().exactOptional(),
      interface_id__lt: z.string().exactOptional(),
      interface_id__gte: z.string().exactOptional(),
      interface_id__gt: z.string().exactOptional(),
      priority__n: z.string().exactOptional(),
      priority__lte: z.string().exactOptional(),
      priority__lt: z.string().exactOptional(),
      priority__gte: z.string().exactOptional(),
      priority__gt: z.string().exactOptional(),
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
      results: z.array(FHRPGroupAssignmentSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupAssignmentsId = os
  .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int(),
      interface: z.object({}).meta({ readOnly: true }).exactOptional(),
      interface_id: z.int().min(0).max(9223372036854776000),
      interface_type: z.string(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      priority: z.int().min(0).max(255),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamFhrpGroupAssignmentsId = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int(),
      interface: z.object({}).meta({ readOnly: true }).exactOptional(),
      interface_id: z.int().min(0).max(9223372036854776000),
      interface_type: z.string(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      priority: z.int().min(0).max(255),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(FHRPGroupAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamFhrpGroups = os
  .route({ method: 'GET', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      auth_key: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      protocol: z.string().exactOptional(),
      auth_type: z.string().exactOptional(),
      related_ip: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group_id__lte: z.string().exactOptional(),
      group_id__lt: z.string().exactOptional(),
      group_id__gte: z.string().exactOptional(),
      group_id__gt: z.string().exactOptional(),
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
      auth_key__n: z.string().exactOptional(),
      auth_key__ic: z.string().exactOptional(),
      auth_key__nic: z.string().exactOptional(),
      auth_key__iew: z.string().exactOptional(),
      auth_key__niew: z.string().exactOptional(),
      auth_key__isw: z.string().exactOptional(),
      auth_key__nisw: z.string().exactOptional(),
      auth_key__ie: z.string().exactOptional(),
      auth_key__nie: z.string().exactOptional(),
      auth_key__empty: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      protocol__n: z.string().exactOptional(),
      auth_type__n: z.string().exactOptional(),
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
      results: z.array(FHRPGroupSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamFhrpGroupsId = os
  .route({ method: 'PUT', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth_key: z.string().max(255).exactOptional(),
      auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group_id: z.int().min(0).max(32767),
      ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().max(100).exactOptional(),
      protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamFhrpGroupsId = os
  .route({ method: 'DELETE', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamFhrpGroupsId = os
  .route({ method: 'PATCH', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth_key: z.string().max(255).exactOptional(),
      auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group_id: z.int().min(0).max(32767),
      ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().max(100).exactOptional(),
      protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(FHRPGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpAddresses = os
  .route({ method: 'GET', path: '/ipam/ip-addresses/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      dns_name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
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
      present_in_vrf_id: z.string().exactOptional(),
      present_in_vrf: z.string().exactOptional(),
      device: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      interface: z.string().exactOptional(),
      interface_id: z.string().exactOptional(),
      vminterface: z.string().exactOptional(),
      vminterface_id: z.string().exactOptional(),
      fhrpgroup_id: z.string().exactOptional(),
      assigned_to_interface: z.string().exactOptional(),
      status: z.string().exactOptional(),
      role: z.string().exactOptional(),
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
      dns_name__empty: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
      interface__n: z.string().exactOptional(),
      interface_id__n: z.string().exactOptional(),
      vminterface__n: z.string().exactOptional(),
      vminterface_id__n: z.string().exactOptional(),
      fhrpgroup_id__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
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
      results: z.array(IPAddressSchema),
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
      assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
      assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
      assigned_object_type: z.string().nullable().exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      dns_name: z
        .string()
        .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
        .max(255)
        .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
        .exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      nat_inside: z
        .int()
        .nullable()
        .meta({ description: 'The IP for which this address is the "outside" IP' })
        .exactOptional(),
      nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
      role: z
        .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
        .meta({ description: 'The functional role of this IP' })
        .exactOptional(),
      status: z
        .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
        .meta({ description: 'The operational status of this IP' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
      assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
      assigned_object_type: z.string().nullable().exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      dns_name: z
        .string()
        .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
        .max(255)
        .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
        .exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      nat_inside: z
        .int()
        .nullable()
        .meta({ description: 'The IP for which this address is the "outside" IP' })
        .exactOptional(),
      nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
      role: z
        .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
        .meta({ description: 'The functional role of this IP' })
        .exactOptional(),
      status: z
        .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
        .meta({ description: 'The operational status of this IP' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(IPAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRanges = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      description: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      family: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      start_address: z.string().exactOptional(),
      end_address: z.string().exactOptional(),
      contains: z.string().exactOptional(),
      vrf_id: z.string().exactOptional(),
      vrf: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      status: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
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
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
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
      results: z.array(IPRangeSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamIpRangesId = os
  .route({ method: 'PUT', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      children: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      role: z
        .int()
        .nullable()
        .meta({ description: 'The primary function of this range' })
        .exactOptional(),
      size: z.int().meta({ readOnly: true }).exactOptional(),
      start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
      status: z
        .enum(['active', 'reserved', 'deprecated'])
        .meta({ description: 'Operational status of this range' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamIpRangesId = os
  .route({ method: 'DELETE', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamIpRangesId = os
  .route({ method: 'PATCH', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      children: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      role: z
        .int()
        .nullable()
        .meta({ description: 'The primary function of this range' })
        .exactOptional(),
      size: z.int().meta({ readOnly: true }).exactOptional(),
      start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
      status: z
        .enum(['active', 'reserved', 'deprecated'])
        .meta({ description: 'Operational status of this range' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(IPRangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamIpRangesIdAvailableIps = os
  .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/available-ips/', tags: ['ipam'] })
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

export const postIpamIpRangesIdAvailableIps = os
  .route({
    method: 'POST',
    path: '/ipam/ip-ranges/{id}/available-ips/',
    tags: ['ipam'],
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
  .output(z.array(IPAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpnTerminations = os
  .route({ method: 'GET', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      assigned_object_type_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      l2vpn_id: z.string().exactOptional(),
      l2vpn: z.string().exactOptional(),
      region: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      interface: z.string().exactOptional(),
      interface_id: z.string().exactOptional(),
      vminterface: z.string().exactOptional(),
      vminterface_id: z.string().exactOptional(),
      vlan: z.string().exactOptional(),
      vlan_vid: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_id: z.string().exactOptional(),
      assigned_object_type: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      assigned_object_type_id__n: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      l2vpn_id__n: z.string().exactOptional(),
      l2vpn__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      virtual_machine__n: z.string().exactOptional(),
      virtual_machine_id__n: z.string().exactOptional(),
      interface__n: z.string().exactOptional(),
      interface_id__n: z.string().exactOptional(),
      vminterface__n: z.string().exactOptional(),
      vminterface_id__n: z.string().exactOptional(),
      vlan__n: z.string().exactOptional(),
      vlan_vid__n: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__lte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__lt: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__gte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__gt: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_id__n: z.string().exactOptional(),
      assigned_object_type__n: z.string().exactOptional(),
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
      results: z.array(L2VPNTerminationSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnTerminationsId = os
  .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
      assigned_object_id: z.int().min(0).max(9223372036854776000),
      assigned_object_type: z.string(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      l2vpn: z.int(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamL2vpnTerminationsId = os
  .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
      assigned_object_id: z.int().min(0).max(9223372036854776000),
      assigned_object_type: z.string(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      l2vpn: z.int(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(L2VPNTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamL2vpns = os
  .route({ method: 'GET', path: '/ipam/l2vpns/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      identifier: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      type: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      import_target_id: z.string().exactOptional(),
      import_target: z.string().exactOptional(),
      export_target_id: z.string().exactOptional(),
      export_target: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      identifier__n: z.string().exactOptional(),
      identifier__lte: z.string().exactOptional(),
      identifier__lt: z.string().exactOptional(),
      identifier__gte: z.string().exactOptional(),
      identifier__gt: z.string().exactOptional(),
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
      type__n: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      import_target_id__n: z.string().exactOptional(),
      import_target__n: z.string().exactOptional(),
      export_target_id__n: z.string().exactOptional(),
      export_target__n: z.string().exactOptional(),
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
      results: z.array(L2VPNSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamL2vpnsId = os
  .route({ method: 'PUT', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      export_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      identifier: z
        .int()
        .min(-9223372036854776000)
        .max(9223372036854776000)
        .nullable()
        .exactOptional(),
      import_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpamL2vpnsId = os
  .route({ method: 'DELETE', path: '/ipam/l2vpns/{id}/', tags: ['ipam'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamL2vpnsId = os
  .route({ method: 'PATCH', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      export_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      identifier: z
        .int()
        .min(-9223372036854776000)
        .max(9223372036854776000)
        .nullable()
        .exactOptional(),
      import_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z.enum([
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
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(L2VPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixes = os
  .route({ method: 'GET', path: '/ipam/prefixes/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      is_pool: z.string().exactOptional(),
      mark_utilized: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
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
      depth: z.string().exactOptional(),
      children: z.string().exactOptional(),
      mask_length: z.string().exactOptional(),
      mask_length__gte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      mask_length__lte: z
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
      present_in_vrf_id: z.string().exactOptional(),
      present_in_vrf: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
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
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      depth__n: z.string().exactOptional(),
      depth__lte: z.string().exactOptional(),
      depth__lt: z.string().exactOptional(),
      depth__gte: z.string().exactOptional(),
      depth__gt: z.string().exactOptional(),
      children__n: z.string().exactOptional(),
      children__lte: z.string().exactOptional(),
      children__lt: z.string().exactOptional(),
      children__gte: z.string().exactOptional(),
      children__gt: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      vlan_id__n: z.string().exactOptional(),
      vlan_vid__n: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__lte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__lt: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__gte: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      vlan_vid__gt: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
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
      results: z.array(PrefixSchema),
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
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      children: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      is_pool: z
        .boolean()
        .meta({ description: 'All IP addresses within this prefix are considered usable' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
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
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      children: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      family: z.string().meta({ readOnly: true }).exactOptional(),
      is_pool: z
        .boolean()
        .meta({ description: 'All IP addresses within this prefix are considered usable' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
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
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vlan: z.int().nullable().exactOptional(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(PrefixSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailableIps = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-ips/', tags: ['ipam'] })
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
  .output(z.array(IPAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamPrefixesIdAvailablePrefixes = os
  .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-prefixes/', tags: ['ipam'] })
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
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      prefix_length: z.int(),
    }),
  )
  .output(z.array(PrefixSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRirs = os
  .route({ method: 'GET', path: '/ipam/rirs/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      is_private: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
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
      results: z.array(RIRSchema),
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
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      is_private: z
        .boolean()
        .meta({ description: 'IP space managed by this RIR is considered private' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      is_private: z
        .boolean()
        .meta({ description: 'IP space managed by this RIR is considered private' })
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RIRSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRoles = os
  .route({ method: 'GET', path: '/ipam/roles/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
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
      results: z.array(RoleSchema),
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
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamRouteTargets = os
  .route({ method: 'GET', path: '/ipam/route-targets/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      importing_vrf_id: z.string().exactOptional(),
      importing_vrf: z.string().exactOptional(),
      exporting_vrf_id: z.string().exactOptional(),
      exporting_vrf: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      importing_vrf_id__n: z.string().exactOptional(),
      importing_vrf__n: z.string().exactOptional(),
      exporting_vrf_id__n: z.string().exactOptional(),
      exporting_vrf__n: z.string().exactOptional(),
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
      results: z.array(RouteTargetSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamRouteTargetsId = os
  .route({ method: 'PUT', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(21)
        .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamRouteTargetsId = os
  .route({ method: 'PATCH', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(21)
        .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(RouteTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServiceTemplates = os
  .route({ method: 'GET', path: '/ipam/service-templates/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      protocol: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
      protocol__n: z.string().exactOptional(),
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
      results: z.array(ServiceTemplateSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIpamServiceTemplatesId = os
  .route({ method: 'PUT', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      ports: z.array(z.int().min(1).max(65535)),
      protocol: z.enum(['tcp', 'udp', 'sctp']),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpamServiceTemplatesId = os
  .route({ method: 'PATCH', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      ports: z.array(z.int().min(1).max(65535)),
      protocol: z.enum(['tcp', 'udp', 'sctp']),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ServiceTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamServices = os
  .route({ method: 'GET', path: '/ipam/services/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      protocol: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      ipaddress_id: z.string().exactOptional(),
      ipaddress: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
      protocol__n: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      virtual_machine_id__n: z.string().exactOptional(),
      virtual_machine__n: z.string().exactOptional(),
      ipaddress_id__n: z.string().exactOptional(),
      ipaddress__n: z.string().exactOptional(),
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
      results: z.array(ServiceSchema),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      ipaddresses: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      ports: z.array(z.int().min(1).max(65535)),
      protocol: z.enum(['tcp', 'udp', 'sctp']),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      ipaddresses: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      ports: z.array(z.int().min(1).max(65535)),
      protocol: z.enum(['tcp', 'udp', 'sctp']),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtual_machine: z.int().nullable().exactOptional(),
    }),
  )
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroups = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      min_vid: z.string().exactOptional(),
      max_vid: z.string().exactOptional(),
      description: z.string().exactOptional(),
      scope_id: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      scope_type: z.string().exactOptional(),
      region: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      sitegroup: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      site: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      location: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      rack: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      clustergroup: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      cluster: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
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
      min_vid__n: z.string().exactOptional(),
      min_vid__lte: z.string().exactOptional(),
      min_vid__lt: z.string().exactOptional(),
      min_vid__gte: z.string().exactOptional(),
      min_vid__gt: z.string().exactOptional(),
      max_vid__n: z.string().exactOptional(),
      max_vid__lte: z.string().exactOptional(),
      max_vid__lt: z.string().exactOptional(),
      max_vid__gte: z.string().exactOptional(),
      max_vid__gt: z.string().exactOptional(),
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
      scope_id__n: z.string().exactOptional(),
      scope_id__lte: z.string().exactOptional(),
      scope_id__lt: z.string().exactOptional(),
      scope_id__gte: z.string().exactOptional(),
      scope_id__gt: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      scope_type__n: z.string().exactOptional(),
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
      results: z.array(VLANGroupSchema),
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
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      max_vid: z
        .int()
        .min(1)
        .max(4094)
        .meta({ description: 'Highest permissible ID of a child VLAN' })
        .exactOptional(),
      min_vid: z
        .int()
        .min(1)
        .max(4094)
        .meta({ description: 'Lowest permissible ID of a child VLAN' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      scope: z.object({}).meta({ readOnly: true }).exactOptional(),
      scope_id: z.int().nullable().exactOptional(),
      scope_type: z.string().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      max_vid: z
        .int()
        .min(1)
        .max(4094)
        .meta({ description: 'Highest permissible ID of a child VLAN' })
        .exactOptional(),
      min_vid: z
        .int()
        .min(1)
        .max(4094)
        .meta({ description: 'Lowest permissible ID of a child VLAN' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      scope: z.object({}).meta({ readOnly: true }).exactOptional(),
      scope_id: z.int().nullable().exactOptional(),
      scope_type: z.string().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(VLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlanGroupsIdAvailableVlans = os
  .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/available-vlans/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AvailableVLANSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpamVlanGroupsIdAvailableVlans = os
  .route({
    method: 'POST',
    path: '/ipam/vlan-groups/{id}/available-vlans/',
    tags: ['ipam'],
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(64),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
    }),
  )
  .output(z.array(VLANSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVlans = os
  .route({ method: 'GET', path: '/ipam/vlans/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      vid: z.string().exactOptional(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      status: z.string().exactOptional(),
      available_on_device: z.string().exactOptional(),
      available_on_virtualmachine: z.string().exactOptional(),
      l2vpn_id: z.string().exactOptional(),
      l2vpn: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      l2vpn_id__n: z.string().exactOptional(),
      l2vpn__n: z.string().exactOptional(),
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
      results: z.array(VLANSchema),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(64),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vid: z.int().min(1).max(4094),
    }),
  )
  .output(VLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpamVrfs = os
  .route({ method: 'GET', path: '/ipam/vrfs/', tags: ['ipam'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      rd: z.string().exactOptional(),
      enforce_unique: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      import_target_id: z.string().exactOptional(),
      import_target: z.string().exactOptional(),
      export_target_id: z.string().exactOptional(),
      export_target: z.string().exactOptional(),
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
      rd__n: z.string().exactOptional(),
      rd__ic: z.string().exactOptional(),
      rd__nic: z.string().exactOptional(),
      rd__iew: z.string().exactOptional(),
      rd__niew: z.string().exactOptional(),
      rd__isw: z.string().exactOptional(),
      rd__nisw: z.string().exactOptional(),
      rd__ie: z.string().exactOptional(),
      rd__nie: z.string().exactOptional(),
      rd__empty: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      import_target_id__n: z.string().exactOptional(),
      import_target__n: z.string().exactOptional(),
      export_target_id__n: z.string().exactOptional(),
      export_target__n: z.string().exactOptional(),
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
      results: z.array(VRFSchema),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enforce_unique: z
        .boolean()
        .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
        .exactOptional(),
      export_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      import_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rd: z
        .string()
        .max(21)
        .nullable()
        .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enforce_unique: z
        .boolean()
        .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
        .exactOptional(),
      export_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      import_targets: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rd: z
        .string()
        .max(21)
        .nullable()
        .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(VRFSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
