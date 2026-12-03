import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GroupEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  UserEntitySchema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['groups'],
    summary: 'List Groups',
    description: 'List Groups',
    successDescription: 'A list of Groups objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      ids: z.string().exactOptional(),
    }),
  )
  .output(z.array(GroupEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['groups'],
    summary: 'Create Group',
    description: 'Create Group',
    successStatus: 201,
    successDescription: 'The Groups object.',
  })
  .output(GroupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdMembershipsUserId = os
  .route({
    method: 'DELETE',
    path: '/groups/{group_id}/memberships/{user_id}',
    tags: ['groups'],
    summary: 'Delete Group User',
    description: 'Delete Group User',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdMembershipsUserId = os
  .route({
    method: 'PATCH',
    path: '/groups/{group_id}/memberships/{user_id}',
    tags: ['groups'],
    summary: 'Update Group User',
    description: 'Update Group User',
    successDescription: 'The GroupUsers object.',
  })
  .input(
    z.object({
      group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(GroupUserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdPermissions = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/permissions',
    tags: ['groups'],
    summary: 'List Permissions',
    description: 'List Permissions',
    successDescription: 'A list of Permissions objects.',
  })
  .input(
    z.object({
      group_id: z.string(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      path: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      include_groups: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(PermissionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdUsers = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/users',
    tags: ['groups'],
    summary: 'List Group Users',
    description: 'List Group Users',
    successDescription: 'A list of GroupUsers objects.',
  })
  .input(
    z.object({
      group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GroupUserEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdUsers = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/users',
    tags: ['groups'],
    summary: 'Create User',
    description: 'Create User',
    successStatus: 201,
    successDescription: 'The Users object.',
  })
  .input(
    z.object({
      group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(UserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsId = os
  .route({
    method: 'GET',
    path: '/groups/{id}',
    tags: ['groups'],
    summary: 'Show Group',
    description: 'Show Group',
    successDescription: 'The Groups object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(GroupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsId = os
  .route({
    method: 'DELETE',
    path: '/groups/{id}',
    tags: ['groups'],
    summary: 'Delete Group',
    description: 'Delete Group',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsId = os
  .route({
    method: 'PATCH',
    path: '/groups/{id}',
    tags: ['groups'],
    summary: 'Update Group',
    description: 'Update Group',
    successDescription: 'The Groups object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(GroupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
