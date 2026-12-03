import { os } from '@orpc/server'
import { GetRegionsResponseSchema } from '../components'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['Directory API'],
    summary: 'Fetch a list of supported countries/regions for best podcasts',
    description:
      'It returns a dictionary of country codes (e.g., us, gb...) & country names (United States, United Kingdom...). The country code is used in the query parameter **region** of `GET /best_podcasts`.\n',
  })
  .output(GetRegionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
