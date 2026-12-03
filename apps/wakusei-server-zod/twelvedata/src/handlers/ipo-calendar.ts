import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  )
  .output(z.record(z.string(), z.array(GetIpoCalendar200ResponseValueInnerSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
