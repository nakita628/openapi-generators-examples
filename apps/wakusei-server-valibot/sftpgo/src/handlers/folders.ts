import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, BaseVirtualFolderSchema, FilesystemConfigSchema } from '../components'

export const getFolders = os
  .route({
    method: 'GET',
    path: '/folders',
    tags: ['folders'],
    summary: 'Get folders',
    description: 'Returns an array with one or more folders',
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
  .output(v.array(BaseVirtualFolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolders = os
  .route({
    method: 'POST',
    path: '/folders',
    tags: ['folders'],
    summary: 'Add folder',
    description: 'Adds a new folder. A quota scan is required to update the used files/size',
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
      name: v.optional(v.pipe(v.string(), v.description('unique name for this virtual folder'))),
      mapped_path: v.optional(
        v.pipe(v.string(), v.description('absolute filesystem path to use as virtual folder')),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      used_quota_size: v.optional(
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
      ),
      used_quota_files: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      last_quota_update: v.optional(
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
          v.description('Last quota update as unix timestamp in milliseconds'),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of usernames associated with this virtual folder'),
        ),
      ),
      filesystem: v.optional(FilesystemConfigSchema),
    }),
  )
  .output(BaseVirtualFolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFoldersName = os
  .route({
    method: 'GET',
    path: '/folders/{name}',
    tags: ['folders'],
    summary: 'Find folders by name',
    description: 'Returns the folder with the given name if it exists.',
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
  .output(BaseVirtualFolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFoldersName = os
  .route({
    method: 'PUT',
    path: '/folders/{name}',
    tags: ['folders'],
    summary: 'Update folder',
    description: 'Updates an existing folder',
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
      mapped_path: v.optional(
        v.pipe(v.string(), v.description('absolute filesystem path to use as virtual folder')),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      used_quota_size: v.optional(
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
      ),
      used_quota_files: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      last_quota_update: v.optional(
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
          v.description('Last quota update as unix timestamp in milliseconds'),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of usernames associated with this virtual folder'),
        ),
      ),
      filesystem: v.optional(FilesystemConfigSchema),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFoldersName = os
  .route({
    method: 'DELETE',
    path: '/folders/{name}',
    tags: ['folders'],
    summary: 'Delete folder',
    description:
      'Deletes an existing folder. A folder referenced by users or groups cannot be deleted, remove the references first',
    successDescription: 'successful operation',
  })
  .input(v.object({ name: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
