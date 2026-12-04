import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventProtocolsSchema,
  FsEventActionSchema,
  FsEventSchema,
  FsEventStatusSchema,
  FsProvidersSchema,
  LogEventSchema,
  LogEventTypeSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  ProviderEventSchema,
} from '../components'

export const getEventsFs = os
  .route({
    method: 'GET',
    path: '/events/fs',
    tags: ['events'],
    summary: 'Get filesystem events',
    description:
      'Returns an array with one or more filesystem events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      actions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FsEventActionSchema),
          ),
        )
        .exactOptional(),
      username: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      ssh_cmd: z.string().exactOptional(),
      fs_provider: FsProvidersSchema.exactOptional(),
      bucket: z.string().exactOptional(),
      endpoint: z.string().exactOptional(),
      protocols: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventProtocolsSchema),
          ),
        )
        .exactOptional(),
      statuses: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FsEventStatusSchema),
          ),
        )
        .exactOptional(),
      instance_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      from_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      csv_export: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['DESC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FsEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsProvider = os
  .route({
    method: 'GET',
    path: '/events/provider',
    tags: ['events'],
    summary: 'Get provider events',
    description:
      'Returns an array with one or more provider events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      actions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProviderEventActionSchema),
          ),
        )
        .exactOptional(),
      username: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      object_name: z.string().exactOptional(),
      object_types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProviderEventObjectTypeSchema),
          ),
        )
        .exactOptional(),
      instance_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      from_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      csv_export: z.stringbool().default(false).exactOptional(),
      omit_object_data: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['DESC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(ProviderEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsLogs = os
  .route({
    method: 'GET',
    path: '/events/logs',
    tags: ['events'],
    summary: 'Get log events',
    description:
      'Returns an array with one or more log events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      events: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LogEventTypeSchema),
          ),
        )
        .exactOptional(),
      username: z.string().exactOptional(),
      ip: z.string().exactOptional(),
      protocols: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventProtocolsSchema),
          ),
        )
        .exactOptional(),
      instance_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      from_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      csv_export: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['DESC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(LogEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
