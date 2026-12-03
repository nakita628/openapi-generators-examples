import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetIpoCalendar200ResponseValueInnerSchema } from '../components'

export const getIpoCalendar = os
  .route({
    method: 'GET',
    path: '/ipo_calendar',
    tags: ['fundamentals'],
    summary: 'IPO calendar',
    description:
      'The IPO Calendar endpoint provides detailed information on initial public offerings (IPOs), including those that have occurred in the past, are happening today, or are scheduled for the future. Users can access data such as company names, IPO dates, and offering details, allowing them to track and monitor IPO activity efficiently.',
  })
  .input(
    v.object({
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
    }),
  )
  .output(v.record(v.string(), v.array(GetIpoCalendar200ResponseValueInnerSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
