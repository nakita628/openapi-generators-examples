import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
      'name?': type('string'),
      'type?': type('string'),
      'site_id?': type('string'),
      'address?': type('string'),
      'ip_stack?': type('string'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      resource: type({
        'address?': type('string | null').describe(
          'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
        ),
        'address_description?': type('string | null').describe('Resource address description'),
        'device_membership_criteria?': DeviceMembershipCriteriaSchema,
        'filters?': type(ResourceFilterSchema)
          .array()
          .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
        'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual' | null").describe(
          'IP stack type. Only supported for DNS resources.',
        ),
        'name?': type('string').describe('Resource name'),
        'site_id?': type('string.uuid | null').describe(
          'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
        ),
        'type?': type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
          'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
        ),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      resource: type({
        'address?': type('string | null').describe(
          'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
        ),
        'address_description?': type('string | null').describe('Resource address description'),
        'device_membership_criteria?': DeviceMembershipCriteriaSchema,
        'filters?': type(ResourceFilterSchema)
          .array()
          .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
        'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual' | null").describe(
          'IP stack type. Only supported for DNS resources.',
        ),
        'name?': type('string').describe('Resource name'),
        'site_id?': type('string.uuid | null').describe(
          'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
        ),
        'type?': type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
          'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
        ),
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
    type({
      resource_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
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
    type({
      resource_id: type('string'),
      pool_members: type(type({ device_id: type('string.uuid').describe('Client ID') })).array(),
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
    type({
      resource_id: type('string'),
      pool_members: type({
        'add?': type(type('string.uuid').describe('Client ID'))
          .array()
          .describe('Client IDs to add to the pool'),
        'remove?': type(type('string.uuid').describe('Client ID'))
          .array()
          .describe('Client IDs to remove from the pool'),
      }),
    }),
  )
  .output(PoolMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
