import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(BaseVirtualFolderSchema).array())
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
    type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'name?': type('string').describe('unique name for this virtual folder'),
      'mapped_path?': type('string').describe('absolute filesystem path to use as virtual folder'),
      'description?': type('string').describe('optional description'),
      'used_quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'used_quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_quota_update?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Last quota update as unix timestamp in milliseconds'),
      'users?': type('string[]').describe('list of usernames associated with this virtual folder'),
      'filesystem?': FilesystemConfigSchema,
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
    type({
      name: type('string'),
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      name: type('string'),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'mapped_path?': type('string').describe('absolute filesystem path to use as virtual folder'),
      'description?': type('string').describe('optional description'),
      'used_quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'used_quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_quota_update?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Last quota update as unix timestamp in milliseconds'),
      'users?': type('string[]').describe('list of usernames associated with this virtual folder'),
      'filesystem?': FilesystemConfigSchema,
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
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
