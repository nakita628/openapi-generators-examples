import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        address: z.string().exactOptional(),
        ip_stack: z.string().exactOptional(),
      }),
    )
    .output(ResourceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(ResourceCreateRequestSchema)
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesId: t.procedure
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
            .meta({
              description: 'Resource address description',
              examples: ['Production Database'],
            })
            .exactOptional(),
          device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
          filters: z
            .array(ResourceFilterSchema)
            .meta({
              description:
                'Traffic filters restricting the protocols and ports the Resource exposes',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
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
            .meta({
              description: 'Resource address description',
              examples: ['Production Database'],
            })
            .exactOptional(),
          device_membership_criteria: DeviceMembershipCriteriaSchema.exactOptional(),
          filters: z
            .array(ResourceFilterSchema)
            .meta({
              description:
                'Traffic filters restricting the protocols and ports the Resource exposes',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesResourceIdPoolMembers: t.procedure
    .input(
      z.object({
        resource_id: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(PoolMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesResourceIdPoolMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesResourceIdPoolMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
