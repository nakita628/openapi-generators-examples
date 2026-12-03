import { os } from '@orpc/server'
import * as z from 'zod'
import { TimePeriodCompactSchema, TimePeriodResponseSchema } from '../components'

export const getTimePeriods = os
  .route({
    method: 'GET',
    path: '/time_periods',
    tags: ['Time periods'],
    summary: 'Get time periods',
    description: 'Returns compact time period records.',
    successDescription: 'Successfully retrieved the requested time periods.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      start_on: z.iso.date().exactOptional(),
      end_on: z.iso.date().exactOptional(),
      workspace: z.string(),
    }),
  )
  .output(z.object({ data: z.array(TimePeriodCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimePeriodsTimePeriodGid = os
  .route({
    method: 'GET',
    path: '/time_periods/{time_period_gid}',
    tags: ['Time periods'],
    summary: 'Get a time period',
    description: 'Returns the full record for a single time period.',
    successDescription: 'Successfully retrieved the record for a single time period.',
  })
  .input(
    z.object({
      time_period_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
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
    }),
  )
  .output(z.object({ data: TimePeriodResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
