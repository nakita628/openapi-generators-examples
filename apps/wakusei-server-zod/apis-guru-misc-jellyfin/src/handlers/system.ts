import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      minDate: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ description: 'Optional. The minimum date. Format = ISO.' })
        .exactOptional(),
      hasUserId: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Filter log entries if it has user id, or not.' }),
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
  .input(z.object({ key: z.string().meta({ description: 'Configuration key.' }) }))
  .output(z.file())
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
  .input(z.object({ key: z.string().meta({ description: 'Configuration key.' }) }))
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
  .input(z.object({ name: z.string().meta({ description: 'The name of the log file to get.' }) }))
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

export const getSystemWakeOnLanInfo = os
  .route({
    method: 'GET',
    path: '/System/WakeOnLanInfo',
    tags: ['System'],
    summary: 'Gets wake on lan information.',
    successDescription: 'Information retrieved.',
  })
  .output(z.array(WakeOnLanInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
