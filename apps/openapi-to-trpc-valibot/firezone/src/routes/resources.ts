import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
          type: v.string(),
          site_id: v.string(),
          address: v.string(),
          ip_stack: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        resource: v.partial(
          v.object({
            address: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
              ),
              v.metadata({ examples: ['10.0.0.10'] }),
            ),
            address_description: v.pipe(
              v.nullable(v.string()),
              v.description('Resource address description'),
              v.metadata({ examples: ['Production Database'] }),
            ),
            device_membership_criteria: DeviceMembershipCriteriaSchema,
            filters: v.pipe(
              v.array(ResourceFilterSchema),
              v.description(
                'Traffic filters restricting the protocols and ports the Resource exposes',
              ),
              v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
            ),
            ip_stack: v.pipe(
              v.nullable(v.picklist(['ipv4_only', 'ipv6_only', 'dual'])),
              v.description('IP stack type. Only supported for DNS resources.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Resource name'),
              v.metadata({ examples: ['Prod DB'] }),
            ),
            site_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description(
                'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
              ),
              v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
            ),
            type: v.pipe(
              v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
              v.description(
                'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
              ),
              v.metadata({ examples: ['ip'] }),
            ),
          }),
        ),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        resource: v.partial(
          v.object({
            address: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
              ),
              v.metadata({ examples: ['10.0.0.10'] }),
            ),
            address_description: v.pipe(
              v.nullable(v.string()),
              v.description('Resource address description'),
              v.metadata({ examples: ['Production Database'] }),
            ),
            device_membership_criteria: DeviceMembershipCriteriaSchema,
            filters: v.pipe(
              v.array(ResourceFilterSchema),
              v.description(
                'Traffic filters restricting the protocols and ports the Resource exposes',
              ),
              v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
            ),
            ip_stack: v.pipe(
              v.nullable(v.picklist(['ipv4_only', 'ipv6_only', 'dual'])),
              v.description('IP stack type. Only supported for DNS resources.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Resource name'),
              v.metadata({ examples: ['Prod DB'] }),
            ),
            site_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description(
                'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
              ),
              v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
            ),
            type: v.pipe(
              v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
              v.description(
                'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
              ),
              v.metadata({ examples: ['ip'] }),
            ),
          }),
        ),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesResourceIdPoolMembers: t.procedure
    .input(
      v.object({
        resource_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(PoolMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesResourceIdPoolMembers: t.procedure
    .input(
      v.object({
        resource_id: v.string(),
        pool_members: v.pipe(
          v.array(
            v.object({
              device_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Client ID'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              [
                { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
                { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(PoolMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesResourceIdPoolMembers: t.procedure
    .input(
      v.object({
        resource_id: v.string(),
        pool_members: v.partial(
          v.object({
            add: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Client ID'),
                ),
              ),
              v.description('Client IDs to add to the pool'),
              v.metadata({ examples: [['7cb89288-1fb3-433e-a522-2d087e45988d']] }),
            ),
            remove: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Client ID'),
                ),
              ),
              v.description('Client IDs to remove from the pool'),
              v.metadata({ examples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']] }),
            ),
          }),
        ),
      }),
    )
    .output(PoolMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
