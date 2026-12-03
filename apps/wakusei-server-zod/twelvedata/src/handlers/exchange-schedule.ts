import { os } from '@orpc/server'
import * as z from 'zod'
import { GetExchangeSchedule200ResponseSchema } from '../components'

export const getExchangeSchedule = os
  .route({
    method: 'GET',
    path: '/exchange_schedule',
    tags: ['reference_data'],
    summary: 'Exchanges schedule',
    description:
      'The exchanges schedule endpoint provides detailed information about various stock exchanges, including their trading hours and operational days. This data is essential for users who need to know when specific exchanges are open for trading, allowing them to plan their activities around the availability of these markets.',
  })
  .input(
    z.object({
      mic_name: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      date: z.string().exactOptional(),
    }),
  )
  .output(GetExchangeSchedule200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
