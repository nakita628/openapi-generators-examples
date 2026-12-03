import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeviceMembershipCriteriaSchema,
  PoolMemberListResponseSchema,
  PoolMemberResponseSchema,
  ResourceCreateRequestSchema,
  ResourceFilterSchema,
  ResourceListResponseSchema,
  ResourceResponseSchema,
} from '../components'

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources',
    tags: ['Resources'],
    summary: 'List Resources',
    successDescription: 'Resource Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      address: z.string().exactOptional(),
      ip_stack: z.string().exactOptional(),
    }),
  )
  .output(ResourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResources = os
  .route({
    method: 'POST',
    path: '/resources',
    tags: ['Resources'],
    summary: 'Create Resource',
    successStatus: 201,
    successDescription: 'Resource Response',
  })
  .input(ResourceCreateRequestSchema)
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesId = os
  .route({
    method: 'GET',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Show Resource',
    successDescription: 'Resource Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putResourcesId = os
  .route({
    method: 'PUT',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Update Resource',
    successDescription: 'Resource Response',
  })
  .input(
    z.object({
      id: z.string(),
      resource: z.object({
        address: z
          .string()
          .nullable()
          .meta({
            description:
              'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
            examples: ['10.0.0.10'],
          })
          .exactOptional(),
        address_description: z
          .string()
          .nullable()
          .meta({ description: 'Resource address description', examples: ['Production Database'] })
          .exactOptional(),
        device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
        filters: z
          .array(ResourceFilterSchema)
          .meta({
            description: 'Traffic filters restricting the protocols and ports the Resource exposes',
            examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
          })
          .exactOptional(),
        ip_stack: z
          .enum(['ipv4_only', 'ipv6_only', 'dual'])
          .nullable()
          .meta({ description: 'IP stack type. Only supported for DNS resources.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Resource name', examples: ['Prod DB'] })
          .exactOptional(),
        site_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
            examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
          })
          .exactOptional(),
        type: z
          .enum(['cidr', 'ip', 'dns', 'internet', 'device_pool'])
          .meta({
            description:
              'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
            examples: ['ip'],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResourcesId = os
  .route({
    method: 'DELETE',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Delete Resource',
    description:
      'Deletes a Resource. Deleting is not blocked when Policies still use the Resource.\n\nEvery Policy for the Resource is deleted with it, and Clients lose access to the Resource right away. Use `GET /policies?resource_id=...` first to see which Policies will be deleted. The Internet Resource cannot be deleted.\n',
    successDescription: 'Resource Response',
  })
  .input(z.object({ id: z.string() }))
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourcesId = os
  .route({
    method: 'PATCH',
    path: '/resources/{id}',
    tags: ['Resources'],
    summary: 'Update Resource',
    successDescription: 'Resource Response',
  })
  .input(
    z.object({
      id: z.string(),
      resource: z.object({
        address: z
          .string()
          .nullable()
          .meta({
            description:
              'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
            examples: ['10.0.0.10'],
          })
          .exactOptional(),
        address_description: z
          .string()
          .nullable()
          .meta({ description: 'Resource address description', examples: ['Production Database'] })
          .exactOptional(),
        device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
        filters: z
          .array(ResourceFilterSchema)
          .meta({
            description: 'Traffic filters restricting the protocols and ports the Resource exposes',
            examples: [[{ ports: ['5432'], protocol: 'tcp' }]],
          })
          .exactOptional(),
        ip_stack: z
          .enum(['ipv4_only', 'ipv6_only', 'dual'])
          .nullable()
          .meta({ description: 'IP stack type. Only supported for DNS resources.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Resource name', examples: ['Prod DB'] })
          .exactOptional(),
        site_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
            examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
          })
          .exactOptional(),
        type: z
          .enum(['cidr', 'ip', 'dns', 'internet', 'device_pool'])
          .meta({
            description:
              'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
            examples: ['ip'],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(ResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesResourceIdPoolMembers = os
  .route({
    method: 'GET',
    path: '/resources/{resource_id}/pool_members',
    tags: ['Pool Members'],
    summary: 'List Pool Members',
    description:
      'Deprecated. Read `device_membership_criteria` on the Resource instead, which\nalso describes the pools that pick their members by a rule.\n\nLists the Clients a `device_pool` Resource names as its members.\n\nReturns 400 for any other Resource type, and for a device pool whose members are\npicked by a rule rather than named.\n',
    deprecated: true,
    successDescription: 'Pool Member Response',
  })
  .input(
    z.object({
      resource_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(PoolMemberListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putResourcesResourceIdPoolMembers = os
  .route({
    method: 'PUT',
    path: '/resources/{resource_id}/pool_members',
    tags: ['Pool Members'],
    summary: 'Replace Pool Members',
    description:
      "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nReplaces the Resource's entire membership list with the given Clients.\n\nAny Client not named in the request is removed from the pool. To add or\nremove individual Clients without disturbing the rest, use `PATCH`.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
    deprecated: true,
    successDescription: 'Pool Member Response',
  })
  .input(
    z.object({
      resource_id: z.string(),
      pool_members: z
        .array(z.object({ device_id: z.uuid().meta({ description: 'Client ID' }) }))
        .meta({
          examples: [
            [
              { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
              { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
            ],
          ],
        }),
    }),
  )
  .output(PoolMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourcesResourceIdPoolMembers = os
  .route({
    method: 'PATCH',
    path: '/resources/{resource_id}/pool_members',
    tags: ['Pool Members'],
    summary: 'Add or Remove Pool Members',
    description:
      "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nAdds and/or removes individual Clients, leaving every other member of the\npool untouched.\n\nBoth operations are idempotent: adding a Client already in the pool and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso a Client named in both ends up in the pool.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
    deprecated: true,
    successDescription: 'Pool Member Response',
  })
  .input(
    z.object({
      resource_id: z.string(),
      pool_members: z.object({
        add: z
          .array(z.uuid().meta({ description: 'Client ID' }))
          .meta({
            description: 'Client IDs to add to the pool',
            examples: [['7cb89288-1fb3-433e-a522-2d087e45988d']],
          })
          .exactOptional(),
        remove: z
          .array(z.uuid().meta({ description: 'Client ID' }))
          .meta({
            description: 'Client IDs to remove from the pool',
            examples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(PoolMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
