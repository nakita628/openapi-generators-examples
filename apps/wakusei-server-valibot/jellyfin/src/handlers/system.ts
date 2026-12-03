import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      minDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      maxDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      hasUserId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      overview: v.optional(v.string()),
      shortOverview: v.optional(v.string()),
      type: v.optional(v.string()),
      itemId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      username: v.optional(v.string()),
      severity: v.optional(LogLevelSchema),
      sortBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ActivityLogSortBySchema),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SortOrderSchema),
        ),
      ),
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
  .input(v.pipe(ServerConfigurationSchema, v.description('Represents the server configuration.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigurationKey = os
  .route({
    method: 'GET',
    path: '/System/Configuration/{key}',
    tags: ['System'],
    summary: 'Gets a named configuration.',
    successDescription: 'Configuration returned.',
  })
  .input(v.object({ key: v.string() }))
  .output(v.file())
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
  .input(v.object({ key: v.string() }))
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
    v.pipe(
      BrandingOptionsDtoSchema,
      v.description(
        'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
      ),
    ),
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
  .output(v.array(LogFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemLogsLog = os
  .route({
    method: 'GET',
    path: '/System/Logs/Log',
    tags: ['System'],
    summary: 'Gets a log file.',
    successDescription: 'Log file retrieved.',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemPing = os
  .route({
    method: 'GET',
    path: '/System/Ping',
    tags: ['System'],
    summary: 'Pings the system.',
    successDescription: 'Information retrieved.',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemPing = os
  .route({
    method: 'POST',
    path: '/System/Ping',
    tags: ['System'],
    summary: 'Pings the system.',
    successDescription: 'Information retrieved.',
  })
  .output(v.string())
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
