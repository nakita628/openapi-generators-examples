import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppSchema,
  FileListSchema,
  PatchedSettingsRequestSchema,
  SettingsRequestSchema,
  SettingsSchema,
  SystemInfoSchema,
  UsageEnumSchema,
  UsedBySchema,
  VersionHistorySchema,
  VersionSchema,
} from '../components'

export const getAdminApps = os
  .route({
    method: 'GET',
    path: '/admin/apps/',
    tags: ['admin'],
    description: 'Read-only view list all installed apps',
  })
  .output(type(AppSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminFile = os
  .route({
    method: 'GET',
    path: '/admin/file/',
    tags: ['admin'],
    description: 'List files from storage backend.',
  })
  .input(
    type({
      'manageable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'usage?': UsageEnumSchema,
    }),
  )
  .output(type(FileListSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminFile = os
  .route({
    method: 'POST',
    path: '/admin/file/',
    tags: ['admin'],
    description: 'Upload file to storage backend.',
    successDescription: 'No response body',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminFile = os
  .route({
    method: 'DELETE',
    path: '/admin/file/',
    tags: ['admin'],
    description: 'Delete file from storage backend.',
    successDescription: 'No response body',
  })
  .input(type({ 'name?': type('string'), 'usage?': UsageEnumSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminFileUsedBy = os
  .route({ method: 'GET', path: '/admin/file/used_by/', tags: ['admin'] })
  .input(type({ 'name?': type('string') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminModels = os
  .route({
    method: 'GET',
    path: '/admin/models/',
    tags: ['admin'],
    description: 'Read-only view list all installed models',
  })
  .input(
    type({
      'filter_has_attributes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
    }),
  )
  .output(type(AppSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSettings = os
  .route({ method: 'GET', path: '/admin/settings/', tags: ['admin'], description: 'Settings view' })
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminSettings = os
  .route({ method: 'PUT', path: '/admin/settings/', tags: ['admin'], description: 'Settings view' })
  .input(SettingsRequestSchema)
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminSettings = os
  .route({
    method: 'PATCH',
    path: '/admin/settings/',
    tags: ['admin'],
    description: 'Settings view',
  })
  .input(PatchedSettingsRequestSchema)
  .output(SettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSystem = os
  .route({
    method: 'GET',
    path: '/admin/system/',
    tags: ['admin'],
    description: 'Get system information.',
  })
  .output(SystemInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminSystem = os
  .route({
    method: 'POST',
    path: '/admin/system/',
    tags: ['admin'],
    description: 'Get system information.',
  })
  .output(SystemInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminVersion = os
  .route({
    method: 'GET',
    path: '/admin/version/',
    tags: ['admin'],
    description: 'Get running and latest version.',
  })
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminVersionHistory = os
  .route({
    method: 'GET',
    path: '/admin/version/history/',
    tags: ['admin'],
    description: 'VersionHistory Viewset',
  })
  .input(
    type({
      'build?': type('string'),
      'ordering?': type('string'),
      'search?': type('string'),
      'version?': type('string'),
    }),
  )
  .output(type(VersionHistorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminVersionHistoryId = os
  .route({
    method: 'GET',
    path: '/admin/version/history/{id}/',
    tags: ['admin'],
    description: 'VersionHistory Viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VersionHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
