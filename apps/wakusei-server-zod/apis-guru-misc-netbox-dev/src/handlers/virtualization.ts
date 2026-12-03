import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  NestedTagSchema,
  VMInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVMInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

export const getVirtualizationClusterGroups = os
  .route({ method: 'GET', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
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
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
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
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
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
      results: z.array(ClusterGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusterGroups = os
  .route({
    method: 'POST',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterGroups = os
  .route({ method: 'PUT', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterGroups = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusterGroups = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterGroupsId = os
  .route({ method: 'GET', path: '/virtualization/cluster-groups/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterGroupsId = os
  .route({ method: 'PUT', path: '/virtualization/cluster-groups/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterGroupsId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClusterGroupsId = os
  .route({
    method: 'PATCH',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypes = os
  .route({ method: 'GET', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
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
      results: z.array(ClusterTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusterTypes = os
  .route({
    method: 'POST',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterTypes = os
  .route({ method: 'PUT', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterTypes = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusterTypes = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypesId = os
  .route({ method: 'GET', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterTypesId = os
  .route({ method: 'PUT', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterTypesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClusterTypesId = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusters = os
  .route({ method: 'GET', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      type_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      status: z.string().exactOptional(),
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
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      type_id__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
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
      results: z.array(ClusterSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusters = os
  .route({
    method: 'POST',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusters = os
  .route({ method: 'PUT', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusters = os
  .route({
    method: 'DELETE',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusters = os
  .route({ method: 'PATCH', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClustersId = os
  .route({ method: 'GET', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClustersId = os
  .route({ method: 'PUT', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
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
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['planned', 'staging', 'active', 'decommissioning', 'offline'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z.int(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClustersId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/clusters/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClustersId = os
  .route({ method: 'PATCH', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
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
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['planned', 'staging', 'active', 'decommissioning', 'offline'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z.int(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfaces = os
  .route({ method: 'GET', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      mtu: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cluster_id: z.string().exactOptional(),
      cluster: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      bridge_id: z.string().exactOptional(),
      mac_address: z.string().exactOptional(),
      vrf_id: z.string().exactOptional(),
      vrf: z.string().exactOptional(),
      l2vpn_id: z.string().exactOptional(),
      l2vpn: z.string().exactOptional(),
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
      mtu__n: z.string().exactOptional(),
      mtu__lte: z.string().exactOptional(),
      mtu__lt: z.string().exactOptional(),
      mtu__gte: z.string().exactOptional(),
      mtu__gt: z.string().exactOptional(),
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
      cluster_id__n: z.string().exactOptional(),
      cluster__n: z.string().exactOptional(),
      virtual_machine_id__n: z.string().exactOptional(),
      virtual_machine__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      bridge_id__n: z.string().exactOptional(),
      mac_address__n: z.string().exactOptional(),
      mac_address__ic: z.string().exactOptional(),
      mac_address__nic: z.string().exactOptional(),
      mac_address__iew: z.string().exactOptional(),
      mac_address__niew: z.string().exactOptional(),
      mac_address__isw: z.string().exactOptional(),
      mac_address__nisw: z.string().exactOptional(),
      mac_address__ie: z.string().exactOptional(),
      mac_address__nie: z.string().exactOptional(),
      vrf_id__n: z.string().exactOptional(),
      vrf__n: z.string().exactOptional(),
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
      results: z.array(VMInterfaceSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationInterfaces = os
  .route({
    method: 'POST',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfaces = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationInterfaces = os
  .route({
    method: 'DELETE',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationInterfaces = os
  .route({ method: 'PATCH', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfacesId = os
  .route({ method: 'GET', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfacesId = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      bridge: z.int().nullable().exactOptional(),
      count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
      count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mac_address: z.string().nullable().exactOptional(),
      mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
      mtu: z.int().min(1).max(65536).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      parent: z.int().nullable().exactOptional(),
      tagged_vlans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      untagged_vlan: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtual_machine: z.int(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationInterfacesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/interfaces/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationInterfacesId = os
  .route({ method: 'PATCH', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      bridge: z.int().nullable().exactOptional(),
      count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
      count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      mac_address: z.string().nullable().exactOptional(),
      mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
      mtu: z.int().min(1).max(65536).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      parent: z.int().nullable().exactOptional(),
      tagged_vlans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      untagged_vlan: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      virtual_machine: z.int(),
      vrf: z.int().nullable().exactOptional(),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachines = os
  .route({ method: 'GET', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      cluster: z.string().exactOptional(),
      vcpus: z.string().exactOptional(),
      memory: z.string().exactOptional(),
      disk: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      local_context_data: z.string().exactOptional(),
      status: z.string().exactOptional(),
      cluster_group_id: z.string().exactOptional(),
      cluster_group: z.string().exactOptional(),
      cluster_type_id: z.string().exactOptional(),
      cluster_type: z.string().exactOptional(),
      cluster_id: z.string().exactOptional(),
      device_id: z.string().exactOptional(),
      device: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      name: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      platform_id: z.string().exactOptional(),
      platform: z.string().exactOptional(),
      mac_address: z.string().exactOptional(),
      has_primary_ip: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      cluster__n: z.string().exactOptional(),
      vcpus__n: z.string().exactOptional(),
      vcpus__lte: z.string().exactOptional(),
      vcpus__lt: z.string().exactOptional(),
      vcpus__gte: z.string().exactOptional(),
      vcpus__gt: z.string().exactOptional(),
      memory__n: z.string().exactOptional(),
      memory__lte: z.string().exactOptional(),
      memory__lt: z.string().exactOptional(),
      memory__gte: z.string().exactOptional(),
      memory__gt: z.string().exactOptional(),
      disk__n: z.string().exactOptional(),
      disk__lte: z.string().exactOptional(),
      disk__lt: z.string().exactOptional(),
      disk__gte: z.string().exactOptional(),
      disk__gt: z.string().exactOptional(),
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
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      cluster_group_id__n: z.string().exactOptional(),
      cluster_group__n: z.string().exactOptional(),
      cluster_type_id__n: z.string().exactOptional(),
      cluster_type__n: z.string().exactOptional(),
      cluster_id__n: z.string().exactOptional(),
      device_id__n: z.string().exactOptional(),
      device__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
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
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      platform_id__n: z.string().exactOptional(),
      platform__n: z.string().exactOptional(),
      mac_address__n: z.string().exactOptional(),
      mac_address__ic: z.string().exactOptional(),
      mac_address__nic: z.string().exactOptional(),
      mac_address__iew: z.string().exactOptional(),
      mac_address__niew: z.string().exactOptional(),
      mac_address__isw: z.string().exactOptional(),
      mac_address__nisw: z.string().exactOptional(),
      mac_address__ie: z.string().exactOptional(),
      mac_address__nie: z.string().exactOptional(),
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
      results: z.array(VirtualMachineWithConfigContextSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationVirtualMachines = os
  .route({
    method: 'POST',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationVirtualMachines = os
  .route({ method: 'PUT', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationVirtualMachines = os
  .route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationVirtualMachines = os
  .route({ method: 'PATCH', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachinesId = os
  .route({
    method: 'GET',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationVirtualMachinesId = os
  .route({
    method: 'PUT',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster: z.int().nullable().exactOptional(),
      comments: z.string().exactOptional(),
      config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      local_context_data: z.object({}).nullable().exactOptional(),
      memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      platform: z.int().nullable().exactOptional(),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vcpus: z.number().min(0.01).nullable().exactOptional(),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationVirtualMachinesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationVirtualMachinesId = os
  .route({
    method: 'PATCH',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster: z.int().nullable().exactOptional(),
      comments: z.string().exactOptional(),
      config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      device: z.int().nullable().exactOptional(),
      disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      local_context_data: z.object({}).nullable().exactOptional(),
      memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      platform: z.int().nullable().exactOptional(),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vcpus: z.number().min(0.01).nullable().exactOptional(),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
