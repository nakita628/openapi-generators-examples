import { os } from '@orpc/server'
import * as z from 'zod'
import {
  TenantGroupSchema,
  TenantSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
} from '../components'

export const getTenancyTenantGroups = os
  .route({
    method: 'GET',
    path: '/tenancy/tenant-groups/',
    tags: ['tenancy'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      parent: z.string().exactOptional(),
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
      parent_id__n: z.string().exactOptional(),
      parent__n: z.string().exactOptional(),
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
      results: z.array(TenantGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyTenantGroups = os
  .route({ method: 'POST', path: '/tenancy/tenant-groups/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableTenantGroupSchema)
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantGroupsId = os
  .route({
    method: 'GET',
    path: '/tenancy/tenant-groups/{id}/',
    tags: ['tenancy'],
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
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantGroupsId = os
  .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      parent: z.int().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenantGroupsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/tenant-groups/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyTenantGroupsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      parent: z.int().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenants = os
  .route({
    method: 'GET',
    path: '/tenancy/tenants/',
    tags: ['tenancy'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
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
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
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
      results: z.array(TenantSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyTenants = os
  .route({ method: 'POST', path: '/tenancy/tenants/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableTenantSchema)
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantsId = os
  .route({
    method: 'GET',
    path: '/tenancy/tenants/{id}/',
    tags: ['tenancy'],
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
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantsId = os
  .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(30),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      tags: z.array(z.string().min(1)).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenantsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/tenants/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyTenantsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(30),
      prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
      rack_count: z.int().meta({ readOnly: true }).exactOptional(),
      site_count: z.int().meta({ readOnly: true }).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      tags: z.array(z.string().min(1)).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
