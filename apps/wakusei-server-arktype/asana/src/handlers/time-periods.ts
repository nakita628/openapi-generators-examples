import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      time_period_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'display_name' | 'end_on' | 'parent' | 'parent.display_name' | 'parent.end_on' | 'parent.period' | 'parent.start_on' | 'period' | 'start_on'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': TimePeriodBaseSchema }))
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'start_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_on?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      workspace: type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'display_name' | 'end_on' | 'offset' | 'parent' | 'parent.display_name' | 'parent.end_on' | 'parent.period' | 'parent.start_on' | 'path' | 'period' | 'start_on' | 'uri'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(TimePeriodCompactSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
