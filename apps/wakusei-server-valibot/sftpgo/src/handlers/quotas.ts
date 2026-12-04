import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, FolderQuotaScanSchema, QuotaScanSchema } from '../components'

export const getQuotasUsersScans = os
  .route({
    method: 'GET',
    path: '/quotas/users/scans',
    tags: ['quota'],
    summary: 'Get active user quota scans',
    description: 'Returns the active user quota scans',
    successDescription: 'successful operation',
  })
  .output(v.array(QuotaScanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotasUsersUsernameScan = os
  .route({
    method: 'POST',
    path: '/quotas/users/{username}/scan',
    tags: ['quota'],
    summary: 'Start a user quota scan',
    description:
      'Starts a new quota scan for the given user. A quota scan updates the number of files and their total size for the specified user and the virtual folders, if any, included in his quota',
    successStatus: 202,
    successDescription: 'successful operation',
  })
  .input(v.object({ username: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotasUsersUsernameUsage = os
  .route({
    method: 'PUT',
    path: '/quotas/users/{username}/usage',
    tags: ['quota'],
    summary: 'Update disk quota usage limits',
    description: 'Sets the current used quota limits for the given user',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      mode: v.optional(
        v.pipe(
          v.picklist(['add', 'reset']),
          v.description(
            'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
          ),
          v.metadata({ examples: ['reset'] }),
        ),
      ),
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
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotasUsersUsernameTransferUsage = os
  .route({
    method: 'PUT',
    path: '/quotas/users/{username}/transfer-usage',
    tags: ['quota'],
    summary: 'Update transfer quota usage limits',
    description: 'Sets the current used transfer quota limits for the given user',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      mode: v.optional(
        v.pipe(
          v.picklist(['add', 'reset']),
          v.description(
            'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
          ),
          v.metadata({ examples: ['reset'] }),
        ),
      ),
      used_upload_data_transfer: v.optional(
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
          v.description('The value must be specified as bytes'),
        ),
      ),
      used_download_data_transfer: v.optional(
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
          v.description('The value must be specified as bytes'),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotasFoldersScans = os
  .route({
    method: 'GET',
    path: '/quotas/folders/scans',
    tags: ['quota'],
    summary: 'Get active folder quota scans',
    description: 'Returns the active folder quota scans',
    successDescription: 'successful operation',
  })
  .output(v.array(FolderQuotaScanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotasFoldersNameScan = os
  .route({
    method: 'POST',
    path: '/quotas/folders/{name}/scan',
    tags: ['quota'],
    summary: 'Start a folder quota scan',
    description:
      'Starts a new quota scan for the given folder. A quota scan update the number of files and their total size for the specified folder',
    successStatus: 202,
    successDescription: 'successful operation',
  })
  .input(v.object({ name: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotasFoldersNameUsage = os
  .route({
    method: 'PUT',
    path: '/quotas/folders/{name}/usage',
    tags: ['quota'],
    summary: 'Update folder quota usage limits',
    description: 'Sets the current used quota limits for the given folder',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      name: v.string(),
      mode: v.optional(
        v.pipe(
          v.picklist(['add', 'reset']),
          v.description(
            'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
          ),
          v.metadata({ examples: ['reset'] }),
        ),
      ),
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
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
