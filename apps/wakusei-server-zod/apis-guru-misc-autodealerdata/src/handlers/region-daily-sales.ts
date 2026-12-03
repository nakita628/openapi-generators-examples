import { os } from '@orpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

export const getRegionDailySales = os
  .route({
    method: 'GET',
    path: '/regionDailySales',
    tags: ['Sales Data', 'Analyst Plan Or Greater'],
    summary: 'Brand sales by region and Day',
    description:
      "Get regional sales by brand and day. Most recent data is typically only 2 days old for this endpoint.\n    \nThe Day field is in YYYY-MM-DD format. For example if you wanted sales data from April 5th of 2020 the day field would be '2020-04-05'\n\nData availability depends on region and goes back up to 2016.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({ jwt: z.string(), brandName: z.string(), regionName: z.string(), day: z.iso.date() }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
