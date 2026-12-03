import { os } from '@orpc/server'
import * as z from 'zod'
import { NextPageSchema, TimePeriodBaseSchema, TimePeriodCompactSchema } from '../components'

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
            z.array(
              z.enum([
                'display_name',
                'end_on',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'period',
                'start_on',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: TimePeriodBaseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      start_on: z.iso.date().exactOptional(),
      end_on: z.iso.date().exactOptional(),
      workspace: z.string(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'display_name',
                'end_on',
                'offset',
                'parent',
                'parent.display_name',
                'parent.end_on',
                'parent.period',
                'parent.start_on',
                'path',
                'period',
                'start_on',
                'uri',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(TimePeriodCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
