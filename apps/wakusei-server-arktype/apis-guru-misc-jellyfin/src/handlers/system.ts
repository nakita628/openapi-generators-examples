import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActivityLogEntryQueryResultSchema,
  EndPointInfoSchema,
  LogFileSchema,
  MediaEncoderPathDtoSchema,
  MetadataOptionsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SystemInfoSchema,
  WakeOnLanInfoSchema,
} from '../components'

export const getSystemActivityLogEntries = os
  .route({
    method: 'GET',
    path: '/System/ActivityLog/Entries',
    tags: ['ActivityLog'],
    summary: 'Gets activity log entries.',
    successDescription: 'Activity log returned.',
  })
  .input(
    type({
      'startIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The maximum number of records to return.'),
      ),
      'minDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Optional. The minimum date. Format = ISO.'),
      'hasUserId?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Filter log entries if it has user id, or not.'),
      ),
    }),
  )
  .output(ActivityLogEntryQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfiguration = os
  .route({
    method: 'GET',
    path: '/System/Configuration',
    tags: ['Configuration'],
    summary: 'Gets application configuration.',
    successDescription: 'Application configuration returned.',
  })
  .output(ServerConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConfiguration = os
  .route({
    method: 'POST',
    path: '/System/Configuration',
    tags: ['Configuration'],
    summary: 'Updates application configuration.',
    successStatus: 204,
    successDescription: 'Configuration updated.',
  })
  .input(ServerConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigurationMetadataOptionsDefault = os
  .route({
    method: 'GET',
    path: '/System/Configuration/MetadataOptions/Default',
    tags: ['Configuration'],
    summary: 'Gets a default MetadataOptions object.',
    successDescription: 'Metadata options returned.',
  })
  .output(MetadataOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConfigurationKey = os
  .route({
    method: 'GET',
    path: '/System/Configuration/{key}',
    tags: ['Configuration'],
    summary: 'Gets a named configuration.',
    successDescription: 'Configuration returned.',
  })
  .input(type({ key: type('string').describe('Configuration key.') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConfigurationKey = os
  .route({
    method: 'POST',
    path: '/System/Configuration/{key}',
    tags: ['Configuration'],
    summary: 'Updates named configuration.',
    successStatus: 204,
    successDescription: 'Named configuration updated.',
  })
  .input(type({ key: type('string').describe('Configuration key.') }))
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

export const getSystemLogs = os
  .route({
    method: 'GET',
    path: '/System/Logs',
    tags: ['System'],
    summary: 'Gets a list of available server log files.',
    successDescription: 'Information retrieved.',
  })
  .output(type(LogFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemLogsLog = os
  .route({
    method: 'GET',
    path: '/System/Logs/Log',
    tags: ['System'],
    summary: 'Gets a log file.',
    successDescription: 'Log file retrieved.',
  })
  .input(type({ name: type('string').describe('The name of the log file to get.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemMediaEncoderPath = os
  .route({
    method: 'POST',
    path: '/System/MediaEncoder/Path',
    tags: ['Configuration'],
    summary: 'Updates the path to the media encoder.',
    successStatus: 204,
    successDescription: 'Media encoder path updated.',
  })
  .input(MediaEncoderPathDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemPing = os
  .route({
    method: 'GET',
    path: '/System/Ping',
    tags: ['System'],
    summary: 'Pings the system.',
    successDescription: 'Information retrieved.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemPing = os
  .route({
    method: 'POST',
    path: '/System/Ping',
    tags: ['System'],
    summary: 'Pings the system.',
    successDescription: 'Information retrieved.',
  })
  .output(type('string'))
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

export const getSystemWakeOnLanInfo = os
  .route({
    method: 'GET',
    path: '/System/WakeOnLanInfo',
    tags: ['System'],
    summary: 'Gets wake on lan information.',
    successDescription: 'Information retrieved.',
  })
  .output(type(WakeOnLanInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
