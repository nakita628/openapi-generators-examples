import { os } from '@orpc/server'
import * as z from 'zod'
import { BannersSchema } from '../components'

export const getBannersFacets = os
  .route({
    method: 'GET',
    path: '/banners/{facets}',
    tags: ['Product List Page'],
    summary: 'Get list of banners registered for query',
    description:
      'Lists the banners registered for a given query. Check the [configuring banners documentation](https://help.vtex.com/en/tracks/vtex-intelligent-search--19wrbB7nEQcmwzDPl1l4Cb/4ViKEivLJtJsvpaW0aqIQ5) for a full explanation of the banner feature.',
  })
  .input(
    z.object({
      facets: z.string().nullable().default('/'),
      query: z.string().exactOptional(),
      locale: z.string().nullable().exactOptional(),
    }),
  )
  .output(BannersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
