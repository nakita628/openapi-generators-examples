import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jwt: v.string(),
      brandName: v.string(),
      regionName: v.string(),
      day: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
