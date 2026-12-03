import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseFirewallRuleSchema,
  BaseIPSetSchema,
  BaseL2NetworkSchema,
  BaseNSXManagerSchema,
  BaseSecurityGroupSchema,
  BaseServiceGroupSchema,
  BaseServiceSchema,
  BaseVirtualMachineSchema,
  BaseVnicSchema,
  ClusterSchema,
  DatastoreSchema,
  DistributedVirtualPortgroupSchema,
  DistributedVirtualSwitchSchema,
  EntityNameSchema,
  FlowSchema,
  FolderSchema,
  HostSchema,
  NamesRequestSchema,
  NamesResponseSchema,
  PagedListResponseWithTimeSchema,
  ProblemEventSchema,
  SecurityTagSchema,
  VCDatacenterSchema,
  VCenterManagerSchema,
  VmknicSchema,
} from '../components'

export const getEntitiesClusters = os
  .route({
    method: 'GET',
    path: '/entities/clusters',
    tags: ['Entities'],
    summary: 'List clusters',
    description: 'List clusters',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesClustersId = os
  .route({
    method: 'GET',
    path: '/entities/clusters/{id}',
    tags: ['Entities'],
    summary: 'Show cluster details',
    description: 'Show cluster details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesDatastores = os
  .route({
    method: 'GET',
    path: '/entities/datastores',
    tags: ['Entities'],
    summary: 'List datastores',
    description: 'List datastores',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesDatastoresId = os
  .route({
    method: 'GET',
    path: '/entities/datastores/{id}',
    tags: ['Entities'],
    summary: 'Show datastore details',
    description: 'Show datastore details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(DatastoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesDistributedVirtualPortgroups = os
  .route({
    method: 'GET',
    path: '/entities/distributed-virtual-portgroups',
    tags: ['Entities'],
    summary: 'List distributed virtual portgroups',
    description: 'List distributed virtual portgroups',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesDistributedVirtualPortgroupsId = os
  .route({
    method: 'GET',
    path: '/entities/distributed-virtual-portgroups/{id}',
    tags: ['Entities'],
    summary: 'Show distributed virtual portgroup details',
    description: 'Show distributed virtual portgroup details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(DistributedVirtualPortgroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesDistributedVirtualSwitches = os
  .route({
    method: 'GET',
    path: '/entities/distributed-virtual-switches',
    tags: ['Entities'],
    summary: 'List distributed virtual switches',
    description: 'List distributed virtual switches',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesDistributedVirtualSwitchesId = os
  .route({
    method: 'GET',
    path: '/entities/distributed-virtual-switches/{id}',
    tags: ['Entities'],
    summary: 'Show distributed virtual switch details',
    description: 'Show distributed virtual switch details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(DistributedVirtualSwitchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFirewallRules = os
  .route({
    method: 'GET',
    path: '/entities/firewall-rules',
    tags: ['Entities'],
    summary: 'List firewall rules',
    description: 'List firewall rules',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFirewallRulesId = os
  .route({
    method: 'GET',
    path: '/entities/firewall-rules/{id}',
    tags: ['Entities'],
    summary: 'Show firewall rule details',
    description: 'Show firewall rule details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseFirewallRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFirewalls = os
  .route({
    method: 'GET',
    path: '/entities/firewalls',
    tags: ['Entities'],
    summary: 'List firewalls',
    description: 'List firewalls',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFirewallsId = os
  .route({
    method: 'GET',
    path: '/entities/firewalls/{id}',
    tags: ['Entities'],
    summary: 'Show firewall details',
    description: 'Show firewall details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseFirewallRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFlows = os
  .route({
    method: 'GET',
    path: '/entities/flows',
    tags: ['Entities'],
    summary: 'List flows',
    description: 'List flows',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFlowsId = os
  .route({
    method: 'GET',
    path: '/entities/flows/{id}',
    tags: ['Entities'],
    summary: 'Show flow details',
    description: 'Show flow details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(FlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFolders = os
  .route({
    method: 'GET',
    path: '/entities/folders',
    tags: ['Entities'],
    summary: 'List folders',
    description: 'List folders',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesFoldersId = os
  .route({
    method: 'GET',
    path: '/entities/folders/{id}',
    tags: ['Entities'],
    summary: 'Show folder details',
    description: 'Show folder details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesHosts = os
  .route({
    method: 'GET',
    path: '/entities/hosts',
    tags: ['Entities'],
    summary: 'List hosts',
    description: 'List hosts',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesHostsId = os
  .route({
    method: 'GET',
    path: '/entities/hosts/{id}',
    tags: ['Entities'],
    summary: 'Show host details',
    description: 'Show host details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(HostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesIpSets = os
  .route({
    method: 'GET',
    path: '/entities/ip-sets',
    tags: ['Entities'],
    summary: 'List ip sets',
    description: 'List ip sets',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesIpSetsId = os
  .route({
    method: 'GET',
    path: '/entities/ip-sets/{id}',
    tags: ['Entities'],
    summary: 'Show ip set details',
    description: 'Show ip set details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseIPSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesLayer2Networks = os
  .route({
    method: 'GET',
    path: '/entities/layer2-networks',
    tags: ['Entities'],
    summary: 'List layer2 networks',
    description: 'List layer2 networks',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesLayer2NetworksId = os
  .route({
    method: 'GET',
    path: '/entities/layer2-networks/{id}',
    tags: ['Entities'],
    summary: 'Show layer2 network details',
    description: 'Show layer2 network details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseL2NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntitiesNames = os
  .route({
    method: 'POST',
    path: '/entities/names',
    tags: ['Entities'],
    summary: 'Get names for entities',
    description: 'Get names for entities.Limit of 1000 entities in a single request.',
  })
  .input(NamesRequestSchema)
  .output(NamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesNamesId = os
  .route({
    method: 'GET',
    path: '/entities/names/{id}',
    tags: ['Entities'],
    summary: 'Get name of an entity',
    description: 'Get name of an entity',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(EntityNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesNsxManagers = os
  .route({
    method: 'GET',
    path: '/entities/nsx-managers',
    tags: ['Entities'],
    summary: 'List nsx managers',
    description: 'List nsx managers',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesNsxManagersId = os
  .route({
    method: 'GET',
    path: '/entities/nsx-managers/{id}',
    tags: ['Entities'],
    summary: 'Show nsx manager details',
    description: 'Show nsx manager details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseNSXManagerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesProblems = os
  .route({
    method: 'GET',
    path: '/entities/problems',
    tags: ['Entities'],
    summary: 'List problems',
    description: 'List problem events.',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesProblemsId = os
  .route({
    method: 'GET',
    path: '/entities/problems/{id}',
    tags: ['Entities'],
    summary: 'Show problem details',
    description: 'Show problem event details.',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(ProblemEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesSecurityGroups = os
  .route({
    method: 'GET',
    path: '/entities/security-groups',
    tags: ['Entities'],
    summary: 'List security groups',
    description: 'List security groups',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesSecurityGroupsId = os
  .route({
    method: 'GET',
    path: '/entities/security-groups/{id}',
    tags: ['Entities'],
    summary: 'Show security group details',
    description: 'Show security group details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseSecurityGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesSecurityTags = os
  .route({
    method: 'GET',
    path: '/entities/security-tags',
    tags: ['Entities'],
    summary: 'List security tags',
    description: 'List security tags',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesSecurityTagsId = os
  .route({
    method: 'GET',
    path: '/entities/security-tags/{id}',
    tags: ['Entities'],
    summary: 'Show security tag details',
    description: 'Show security tag details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(SecurityTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesServiceGroups = os
  .route({
    method: 'GET',
    path: '/entities/service-groups',
    tags: ['Entities'],
    summary: 'List service groups',
    description: 'List service groups',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesServiceGroupsId = os
  .route({
    method: 'GET',
    path: '/entities/service-groups/{id}',
    tags: ['Entities'],
    summary: 'Show service group details',
    description: 'Show service group details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseServiceGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesServices = os
  .route({
    method: 'GET',
    path: '/entities/services',
    tags: ['Entities'],
    summary: 'List services',
    description: 'List services',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesServicesId = os
  .route({
    method: 'GET',
    path: '/entities/services/{id}',
    tags: ['Entities'],
    summary: 'Show service details',
    description: 'Show service details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVcDatacenters = os
  .route({
    method: 'GET',
    path: '/entities/vc-datacenters',
    tags: ['Entities'],
    summary: 'List vCenter datacenters',
    description: 'List vCenter datacenters',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVcDatacentersId = os
  .route({
    method: 'GET',
    path: '/entities/vc-datacenters/{id}',
    tags: ['Entities'],
    summary: 'Show vCenter datacenter details',
    description: 'Show vCenter datacenter details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(VCDatacenterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVcenterManagers = os
  .route({
    method: 'GET',
    path: '/entities/vcenter-managers',
    tags: ['Entities'],
    summary: 'List vCenter managers',
    description: 'List vCenter managers',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVcenterManagersId = os
  .route({
    method: 'GET',
    path: '/entities/vcenter-managers/{id}',
    tags: ['Entities'],
    summary: 'Show vCenter manager details',
    description: 'Show vCenter manager details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(VCenterManagerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVmknics = os
  .route({
    method: 'GET',
    path: '/entities/vmknics',
    tags: ['Entities'],
    summary: 'List vmknics',
    description: 'List vmknics',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVmknicsId = os
  .route({
    method: 'GET',
    path: '/entities/vmknics/{id}',
    tags: ['Entities'],
    summary: 'Show vmknic details',
    description: 'Show vmknic details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(VmknicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVms = os
  .route({
    method: 'GET',
    path: '/entities/vms',
    tags: ['Entities'],
    summary: 'List vms',
    description: 'List vms',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVmsId = os
  .route({
    method: 'GET',
    path: '/entities/vms/{id}',
    tags: ['Entities'],
    summary: 'Show vm details',
    description: 'Show vm details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseVirtualMachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVnics = os
  .route({
    method: 'GET',
    path: '/entities/vnics',
    tags: ['Entities'],
    summary: 'List vnics',
    description: 'List vnics',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseWithTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesVnicsId = os
  .route({
    method: 'GET',
    path: '/entities/vnics/{id}',
    tags: ['Entities'],
    summary: 'Show vnic details',
    description: 'Show vnic details',
  })
  .input(z.object({ id: z.string(), time: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(BaseVnicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
