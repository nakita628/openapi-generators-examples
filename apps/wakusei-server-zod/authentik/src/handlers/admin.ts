import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(AppSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminFile = os
  .route({
    method: 'GET',
    path: '/admin/file/',
    tags: ['admin'],
    description: 'List files from storage backend.',
  })
  .input(
    z.object({
      manageable_only: z.stringbool().default(false).exactOptional(),
      search: z.string().exactOptional(),
      usage: UsageEnumSchema.default('media').exactOptional(),
    }),
  )
  .output(z.array(FileListSchema))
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
  .input(
    z.object({
      name: z.string().exactOptional(),
      usage: UsageEnumSchema.default('media').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminFileUsedBy = os
  .route({ method: 'GET', path: '/admin/file/used_by/', tags: ['admin'] })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminModels = os
  .route({
    method: 'GET',
    path: '/admin/models/',
    tags: ['admin'],
    description: 'Read-only view list all installed models',
  })
  .input(
    z.object({
      filter_has_attributes: z
        .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
        .exactOptional(),
    }),
  )
  .output(z.array(AppSchema))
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
    z.object({
      build: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
      version: z.string().exactOptional(),
    }),
  )
  .output(z.array(VersionHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminVersionHistoryId = os
  .route({
    method: 'GET',
    path: '/admin/version/history/{id}/',
    tags: ['admin'],
    description: 'VersionHistory Viewset',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(VersionHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
