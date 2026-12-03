import { os } from '@orpc/server'
import * as z from 'zod'
import { GetCrossListings200ResponseSchema } from '../components'

export const getCrossListings = os
  .route({
    method: 'GET',
    path: '/cross_listings',
    tags: ['reference_data'],
    summary: 'Cross listings',
    description:
      'The cross_listings endpoint provides a daily updated list of cross-listed symbols for a specified financial instrument. Cross-listed symbols represent the same security available on multiple exchanges. This endpoint is useful for identifying all the exchanges where a particular security is traded, allowing users to access comprehensive trading information across different markets.',
  })
  .input(
    z.object({
      symbol: z.string(),
      exchange: z.string().exactOptional(),
      mic_code: z.string().exactOptional(),
      country: z.string().exactOptional(),
    }),
  )
  .output(GetCrossListings200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
