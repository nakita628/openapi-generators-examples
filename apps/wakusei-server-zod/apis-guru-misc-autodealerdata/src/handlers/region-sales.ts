import { os } from '@orpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

export const getRegionSales = os
  .route({
    method: 'GET',
    path: '/regionSales',
    tags: ['Sales Data', 'Premium', 'Analyst Plan Or Greater'],
    summary: 'Premium. Brand sales by region and month',
    description:
      "Premium. Get regional sales by brand and month, broken down by day. Most recent data is typically only 2 days old for this endpoint.\n    \nThe month field is in YYYY-MM-DD format. For example if you wanted sales data from April of 2020 the month field would be '2020-04-01'\n\nData availability depends on region and goes back up to 2016.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jwt: z.string(),
      brandName: z.string(),
      regionName: z.string(),
      month: z.iso.date(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
