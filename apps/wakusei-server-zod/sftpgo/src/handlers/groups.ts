import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiResponseSchema,
  GroupSchema,
  GroupUserSettingsSchema,
  VirtualFolderSchema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['groups'],
    summary: 'Get groups',
    description: 'Returns an array with one or more groups',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['groups'],
    summary: 'Add group',
    description: 'Adds a new group',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z.int32().min(1).exactOptional(),
      name: z.string().meta({ description: 'name is unique' }).exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'creation time as unix timestamp in milliseconds' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      user_settings: GroupUserSettingsSchema.exactOptional(),
      virtual_folders: z
        .array(VirtualFolderSchema)
        .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
        .exactOptional(),
      users: z
        .array(z.string())
        .meta({ description: 'list of usernames associated with this group' })
        .exactOptional(),
      admins: z
        .array(z.string())
        .meta({ description: 'list of admins usernames associated with this group' })
        .exactOptional(),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsName = os
  .route({
    method: 'GET',
    path: '/groups/{name}',
    tags: ['groups'],
    summary: 'Find groups by name',
    description: 'Returns the group with the given name if it exists.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string(),
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsName = os
  .route({
    method: 'PUT',
    path: '/groups/{name}',
    tags: ['groups'],
    summary: 'Update group',
    description: 'Updates an existing group',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string(),
      id: z.int32().min(1).exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'creation time as unix timestamp in milliseconds' })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      user_settings: GroupUserSettingsSchema.exactOptional(),
      virtual_folders: z
        .array(VirtualFolderSchema)
        .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
        .exactOptional(),
      users: z
        .array(z.string())
        .meta({ description: 'list of usernames associated with this group' })
        .exactOptional(),
      admins: z
        .array(z.string())
        .meta({ description: 'list of admins usernames associated with this group' })
        .exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsName = os
  .route({
    method: 'DELETE',
    path: '/groups/{name}',
    tags: ['groups'],
    summary: 'Delete group',
    description:
      'Deletes an existing group. A group referenced by users or admins cannot be deleted, remove the references first',
    successDescription: 'successful operation',
  })
  .input(z.object({ name: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
