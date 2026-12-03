import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'exchange?': type('string'),
      'mic_code?': type('string'),
      'country?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
    }),
  )
  .output(type({ '[string]': type(GetIpoCalendar200ResponseValueInnerSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
