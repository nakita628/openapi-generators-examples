import { os } from '@orpc/server'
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

export const getResources = os
  .route({
    method: 'GET',
    path: '/resources',
    tags: ['Resources'],
    summary: 'List Resources',
    successDescription: 'Resource Response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.string()),
      site_id: v.optional(v.string()),
      address: v.optional(v.string()),
      ip_stack: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      resource_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
