import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityLogEntryQueryResultSchema,
  ActivityLogSortBySchema,
  BrandingOptionsDtoSchema,
  EndPointInfoSchema,
  LogFileSchema,
  LogLevelSchema,
  MetadataOptionsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SortOrderSchema,
  SystemInfoSchema,
  SystemStorageDtoSchema,
} from '../components'

export const getSystemActivityLogEntries = os
  .route({
    method: 'GET',
    path: '/System/ActivityLog/Entries',
    tags: ['System'],
    summary: 'Gets activity log entries.',
    successDescription: 'Activity log returned.',
  })
  .input(
    z.object({
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minDate: z.iso.datetime({ offset: true }).exactOptional(),
      maxDate: z.iso.datetime({ offset: true }).exactOptional(),
      hasUserId: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      overview: z.string().exactOptional(),
      shortOverview: z.string().exactOptional(),
      type: z.string().exactOptional(),
      itemId: z.uuid().exactOptional(),
      username: z.string().exactOptional(),
      severity: LogLevelSchema.exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ActivityLogSortBySchema),
        )
        .exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
    }),
  )
  .output(ActivityLogEntryQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfiguration = os
  .route({
    method: 'GET',
    path: '/System/Configuration',
    tags: ['System'],
    summary: 'Gets application configuration.',
    successDescription: 'Application configuration returned.',
  })
  .output(ServerConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConfiguration = os
  .route({
    method: 'POST',
    path: '/System/Configuration',
    tags: ['System'],
    summary: 'Updates application configuration.',
    successStatus: 204,
    successDescription: 'Configuration updated.',
  })
  .input(ServerConfigurationSchema.meta({ description: 'Represents the server configuration.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigurationKey = os
  .route({
    method: 'GET',
    path: '/System/Configuration/{key}',
    tags: ['System'],
    summary: 'Gets a named configuration.',
    successDescription: 'Configuration returned.',
  })
  .input(z.object({ key: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConfigurationKey = os
  .route({
    method: 'POST',
    path: '/System/Configuration/{key}',
    tags: ['System'],
    summary: 'Updates named configuration.',
    successStatus: 204,
    successDescription: 'Named configuration updated.',
  })
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConfigurationBranding = os
  .route({
    method: 'POST',
    path: '/System/Configuration/Branding',
    tags: ['System'],
    summary: 'Updates branding configuration.',
    successStatus: 204,
    successDescription: 'Branding configuration updated.',
  })
  .input(
    BrandingOptionsDtoSchema.meta({
      description:
        'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigurationMetadataOptionsDefault = os
  .route({
    method: 'GET',
    path: '/System/Configuration/MetadataOptions/Default',
    tags: ['System'],
    summary: 'Gets a default MetadataOptions object.',
    successDescription: 'Metadata options returned.',
  })
  .output(MetadataOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemEndpoint = os
  .route({
    method: 'GET',
    path: '/System/Endpoint',
    tags: ['System'],
    summary: 'Gets information about the request endpoint.',
    successDescription: 'Information retrieved.',
  })
  .output(EndPointInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemInfo = os
  .route({
    method: 'GET',
    path: '/System/Info',
    tags: ['System'],
    summary: 'Gets information about the server.',
    successDescription: 'Information retrieved.',
  })
  .output(SystemInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemInfoPublic = os
  .route({
    method: 'GET',
    path: '/System/Info/Public',
    tags: ['System'],
    summary: 'Gets public information about the server.',
    successDescription: 'Information retrieved.',
  })
  .output(PublicSystemInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemInfoStorage = os
  .route({
    method: 'GET',
    path: '/System/Info/Storage',
    tags: ['System'],
    summary: 'Gets information about the server.',
    successDescription: 'Information retrieved.',
  })
  .output(SystemStorageDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemLogs = os
  .route({
    method: 'GET',
    path: '/System/Logs',
    tags: ['System'],
    summary: 'Gets a list of available server log files.',
    successDescription: 'Information retrieved.',
  })
  .output(z.array(LogFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemLogsLog = os
  .route({
    method: 'GET',
    path: '/System/Logs/Log',
    tags: ['System'],
    summary: 'Gets a log file.',
    successDescription: 'Log file retrieved.',
  })
  .input(z.object({ name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemPing = os
  .route({
    method: 'GET',
    path: '/System/Ping',
    tags: ['System'],
    summary: 'Pings the system.',
    successDescription: 'Information retrieved.',
  })
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemPing = os
  .route({
    method: 'POST',
    path: '/System/Ping',
    tags: ['System'],
    summary: 'Pings the system.',
    successDescription: 'Information retrieved.',
  })
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemRestart = os
  .route({
    method: 'POST',
    path: '/System/Restart',
    tags: ['System'],
    summary: 'Restarts the application.',
    successStatus: 204,
    successDescription: 'Server restarted.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemShutdown = os
  .route({
    method: 'POST',
    path: '/System/Shutdown',
    tags: ['System'],
    summary: 'Shuts down the application.',
    successStatus: 204,
    successDescription: 'Server shut down.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
