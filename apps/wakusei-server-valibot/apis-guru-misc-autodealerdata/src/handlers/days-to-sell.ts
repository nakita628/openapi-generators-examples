import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

export const getDaysToSell = os
  .route({
    method: 'GET',
    path: '/daysToSell',
    tags: ['Supply Data', 'Developer Plan Or Greater'],
    summary: 'Days a vehicle takes to sell',
    description:
      'Average, median, standard deviation, population variance, and whole region average of the \nnumber of days a vehicle spends on dealer lots for a given brand and region. The average, median, stdDev, and pVar fields are calculated on\na dealer by dealer basis while the whole region average treats the entire region like a single dealership. \nThe average field may differ from the whole region average.\n\nThe available brand and region names can be retrieved from their respective endpoints.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      brandName: v.string(),
      regionName: v.optional(v.optional(v.string(), 'REGION_STATE_CA')),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
