import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(AppSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminFile = os
  .route({
    method: 'GET',
    path: '/admin/file/',
    tags: ['admin'],
    description: 'List files from storage backend.',
  })
  .input(
    v.object({
      manageable_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      search: v.optional(v.string()),
      usage: v.optional(v.optional(UsageEnumSchema, 'media')),
    }),
  )
  .output(v.array(FileListSchema))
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
    v.object({
      name: v.optional(v.string()),
      usage: v.optional(v.optional(UsageEnumSchema, 'media')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminFileUsedBy = os
  .route({ method: 'GET', path: '/admin/file/used_by/', tags: ['admin'] })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminModels = os
  .route({
    method: 'GET',
    path: '/admin/models/',
    tags: ['admin'],
    description: 'Read-only view list all installed models',
  })
  .input(
    v.object({
      filter_has_attributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.array(AppSchema))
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
    v.object({
      build: v.optional(v.string()),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      version: v.optional(v.string()),
    }),
  )
  .output(v.array(VersionHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminVersionHistoryId = os
  .route({
    method: 'GET',
    path: '/admin/version/history/{id}/',
    tags: ['admin'],
    description: 'VersionHistory Viewset',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(VersionHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
