import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
    }),
  )
  .output(v.array(GroupSchema))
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
    v.object({
      confidential_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('name is unique'))),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('creation time as unix timestamp in milliseconds'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('last update time as unix timestamp in milliseconds'),
        ),
      ),
      user_settings: v.optional(GroupUserSettingsSchema),
      virtual_folders: v.optional(
        v.pipe(
          v.array(VirtualFolderSchema),
          v.description('mapping between virtual SFTPGo paths and folders'),
        ),
      ),
      users: v.optional(
        v.pipe(v.array(v.string()), v.description('list of usernames associated with this group')),
      ),
      admins: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of admins usernames associated with this group'),
        ),
      ),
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
    v.object({
      name: v.string(),
      confidential_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('creation time as unix timestamp in milliseconds'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('last update time as unix timestamp in milliseconds'),
        ),
      ),
      user_settings: v.optional(GroupUserSettingsSchema),
      virtual_folders: v.optional(
        v.pipe(
          v.array(VirtualFolderSchema),
          v.description('mapping between virtual SFTPGo paths and folders'),
        ),
      ),
      users: v.optional(
        v.pipe(v.array(v.string()), v.description('list of usernames associated with this group')),
      ),
      admins: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of admins usernames associated with this group'),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
