import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(BaseVirtualFolderSchema))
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
    z.object({
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z.int32().min(1).exactOptional(),
      name: z.string().meta({ description: 'unique name for this virtual folder' }).exactOptional(),
      mapped_path: z
        .string()
        .meta({ description: 'absolute filesystem path to use as virtual folder' })
        .exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      used_quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      used_quota_files: z.int32().exactOptional(),
      last_quota_update: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
        .exactOptional(),
      users: z
        .array(z.string())
        .meta({ description: 'list of usernames associated with this virtual folder' })
        .exactOptional(),
      filesystem: FilesystemConfigSchema.exactOptional(),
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
    z.object({
      name: z.string(),
      id: z.int32().min(1).exactOptional(),
      mapped_path: z
        .string()
        .meta({ description: 'absolute filesystem path to use as virtual folder' })
        .exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      used_quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      used_quota_files: z.int32().exactOptional(),
      last_quota_update: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
        .exactOptional(),
      users: z
        .array(z.string())
        .meta({ description: 'list of usernames associated with this virtual folder' })
        .exactOptional(),
      filesystem: FilesystemConfigSchema.exactOptional(),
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
  .input(z.object({ name: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
