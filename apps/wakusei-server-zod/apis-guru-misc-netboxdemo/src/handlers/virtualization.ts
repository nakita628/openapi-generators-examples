import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  VirtualMachineInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVirtualMachineInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

export const getVirtualizationClusterGroups = os
  .route({
    method: 'GET',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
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

export const getVirtualizationClusterGroupsId = os
  .route({
    method: 'GET',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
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
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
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
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypes = os
  .route({
    method: 'GET',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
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

export const getVirtualizationClusterTypesId = os
  .route({
    method: 'GET',
    path: '/virtualization/cluster-types/{id}/',
    tags: ['virtualization'],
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
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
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
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusters = os
  .route({
    method: 'GET',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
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
      type_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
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
      type_id__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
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

export const getVirtualizationClustersId = os
  .route({
    method: 'GET',
    path: '/virtualization/clusters/{id}/',
    tags: ['virtualization'],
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
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(100),
      site: z.int().nullable().exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z.int(),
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
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      device_count: z.int().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(100),
      site: z.int().nullable().exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      type: z.int(),
      virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfaces = os
  .route({
    method: 'GET',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      mtu: z.string().exactOptional(),
      q: z.string().exactOptional(),
      virtual_machine_id: z.string().exactOptional(),
      virtual_machine: z.string().exactOptional(),
      mac_address: z.string().exactOptional(),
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
      mtu__n: z.string().exactOptional(),
      mtu__lte: z.string().exactOptional(),
      mtu__lt: z.string().exactOptional(),
      mtu__gte: z.string().exactOptional(),
      mtu__gt: z.string().exactOptional(),
      virtual_machine_id__n: z.string().exactOptional(),
      virtual_machine__n: z.string().exactOptional(),
      mac_address__n: z.string().exactOptional(),
      mac_address__ic: z.string().exactOptional(),
      mac_address__nic: z.string().exactOptional(),
      mac_address__iew: z.string().exactOptional(),
      mac_address__niew: z.string().exactOptional(),
      mac_address__isw: z.string().exactOptional(),
      mac_address__nisw: z.string().exactOptional(),
      mac_address__ie: z.string().exactOptional(),
      mac_address__nie: z.string().exactOptional(),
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
      results: z.array(VirtualMachineInterfaceSchema),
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
  .input(WritableVirtualMachineInterfaceSchema)
  .output(VirtualMachineInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfacesId = os
  .route({
    method: 'GET',
    path: '/virtualization/interfaces/{id}/',
    tags: ['virtualization'],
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
  .output(VirtualMachineInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfacesId = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().max(200).exactOptional(),
      enabled: z.boolean().exactOptional(),
      mac_address: z.string().nullable().exactOptional(),
      mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
      mtu: z.int().min(1).max(65536).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      tagged_vlans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      type: z.enum([
        'virtual',
        'lag',
        '100base-tx',
        '1000base-t',
        '2.5gbase-t',
        '5gbase-t',
        '10gbase-t',
        '10gbase-cx4',
        '1000base-x-gbic',
        '1000base-x-sfp',
        '10gbase-x-sfpp',
        '10gbase-x-xfp',
        '10gbase-x-xenpak',
        '10gbase-x-x2',
        '25gbase-x-sfp28',
        '40gbase-x-qsfpp',
        '50gbase-x-sfp28',
        '100gbase-x-cfp',
        '100gbase-x-cfp2',
        '200gbase-x-cfp2',
        '100gbase-x-cfp4',
        '100gbase-x-cpak',
        '100gbase-x-qsfp28',
        '200gbase-x-qsfp56',
        '400gbase-x-qsfpdd',
        '400gbase-x-osfp',
        'ieee802.11a',
        'ieee802.11g',
        'ieee802.11n',
        'ieee802.11ac',
        'ieee802.11ad',
        'ieee802.11ax',
        'gsm',
        'cdma',
        'lte',
        'sonet-oc3',
        'sonet-oc12',
        'sonet-oc48',
        'sonet-oc192',
        'sonet-oc768',
        'sonet-oc1920',
        'sonet-oc3840',
        '1gfc-sfp',
        '2gfc-sfp',
        '4gfc-sfp',
        '8gfc-sfpp',
        '16gfc-sfpp',
        '32gfc-sfp28',
        '128gfc-sfp28',
        'infiniband-sdr',
        'infiniband-ddr',
        'infiniband-qdr',
        'infiniband-fdr10',
        'infiniband-fdr',
        'infiniband-edr',
        'infiniband-hdr',
        'infiniband-ndr',
        'infiniband-xdr',
        't1',
        'e1',
        't3',
        'e3',
        'cisco-stackwise',
        'cisco-stackwise-plus',
        'cisco-flexstack',
        'cisco-flexstack-plus',
        'juniper-vcp',
        'extreme-summitstack',
        'extreme-summitstack-128',
        'extreme-summitstack-256',
        'extreme-summitstack-512',
        'other',
      ]),
      untagged_vlan: z.int().nullable().exactOptional(),
      virtual_machine: z.int().nullable().exactOptional(),
    }),
  )
  .output(VirtualMachineInterfaceSchema)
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
      description: z.string().max(200).exactOptional(),
      enabled: z.boolean().exactOptional(),
      mac_address: z.string().nullable().exactOptional(),
      mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
      mtu: z.int().min(1).max(65536).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      tagged_vlans: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      type: z.enum([
        'virtual',
        'lag',
        '100base-tx',
        '1000base-t',
        '2.5gbase-t',
        '5gbase-t',
        '10gbase-t',
        '10gbase-cx4',
        '1000base-x-gbic',
        '1000base-x-sfp',
        '10gbase-x-sfpp',
        '10gbase-x-xfp',
        '10gbase-x-xenpak',
        '10gbase-x-x2',
        '25gbase-x-sfp28',
        '40gbase-x-qsfpp',
        '50gbase-x-sfp28',
        '100gbase-x-cfp',
        '100gbase-x-cfp2',
        '200gbase-x-cfp2',
        '100gbase-x-cfp4',
        '100gbase-x-cpak',
        '100gbase-x-qsfp28',
        '200gbase-x-qsfp56',
        '400gbase-x-qsfpdd',
        '400gbase-x-osfp',
        'ieee802.11a',
        'ieee802.11g',
        'ieee802.11n',
        'ieee802.11ac',
        'ieee802.11ad',
        'ieee802.11ax',
        'gsm',
        'cdma',
        'lte',
        'sonet-oc3',
        'sonet-oc12',
        'sonet-oc48',
        'sonet-oc192',
        'sonet-oc768',
        'sonet-oc1920',
        'sonet-oc3840',
        '1gfc-sfp',
        '2gfc-sfp',
        '4gfc-sfp',
        '8gfc-sfpp',
        '16gfc-sfpp',
        '32gfc-sfp28',
        '128gfc-sfp28',
        'infiniband-sdr',
        'infiniband-ddr',
        'infiniband-qdr',
        'infiniband-fdr10',
        'infiniband-fdr',
        'infiniband-edr',
        'infiniband-hdr',
        'infiniband-ndr',
        'infiniband-xdr',
        't1',
        'e1',
        't3',
        'e3',
        'cisco-stackwise',
        'cisco-stackwise-plus',
        'cisco-flexstack',
        'cisco-flexstack-plus',
        'juniper-vcp',
        'extreme-summitstack',
        'extreme-summitstack-128',
        'extreme-summitstack-256',
        'extreme-summitstack-512',
        'other',
      ]),
      untagged_vlan: z.int().nullable().exactOptional(),
      virtual_machine: z.int().nullable().exactOptional(),
    }),
  )
  .output(VirtualMachineInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachines = os
  .route({
    method: 'GET',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      cluster: z.string().exactOptional(),
      vcpus: z.string().exactOptional(),
      memory: z.string().exactOptional(),
      disk: z.string().exactOptional(),
      local_context_data: z.string().exactOptional(),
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
      status: z.string().exactOptional(),
      cluster_group_id: z.string().exactOptional(),
      cluster_group: z.string().exactOptional(),
      cluster_type_id: z.string().exactOptional(),
      cluster_type: z.string().exactOptional(),
      cluster_id: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      platform_id: z.string().exactOptional(),
      platform: z.string().exactOptional(),
      mac_address: z.string().exactOptional(),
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
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      cluster_group_id__n: z.string().exactOptional(),
      cluster_group__n: z.string().exactOptional(),
      cluster_type_id__n: z.string().exactOptional(),
      cluster_type__n: z.string().exactOptional(),
      cluster_id__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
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

export const getVirtualizationVirtualMachinesId = os
  .route({
    method: 'GET',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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
      cluster: z.int(),
      comments: z.string().exactOptional(),
      config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      local_context_data: z.string().nullable().exactOptional(),
      memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      platform: z.int().nullable().exactOptional(),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.string().meta({ readOnly: true }).exactOptional(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vcpus: z.int().min(0).max(32767).nullable().exactOptional(),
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
      cluster: z.int(),
      comments: z.string().exactOptional(),
      config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      local_context_data: z.string().nullable().exactOptional(),
      memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
      name: z.string().min(1).max(64),
      platform: z.int().nullable().exactOptional(),
      primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
      primary_ip4: z.int().nullable().exactOptional(),
      primary_ip6: z.int().nullable().exactOptional(),
      role: z.int().nullable().exactOptional(),
      site: z.string().meta({ readOnly: true }).exactOptional(),
      status: z
        .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      vcpus: z.int().min(0).max(32767).nullable().exactOptional(),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
