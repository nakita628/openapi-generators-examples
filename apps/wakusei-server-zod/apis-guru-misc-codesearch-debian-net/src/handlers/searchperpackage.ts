import { os } from '@orpc/server'
import * as z from 'zod'
import { PackageSearchResultSchema } from '../components'

export const getSearchperpackage = os
  .route({
    method: 'GET',
    path: '/searchperpackage',
    tags: ['search'],
    summary: 'Like /search, but aggregates per package',
    description:
      'The search results are currently sorted arbitrarily, but we intend to sort them by ranking eventually: https://github.com/Debian/dcs/blob/51338e934eb7ee18d00c5c18531c0790a83cb698/cmd/dcs-web/querymanager.go#L719',
    successDescription: 'All search results',
  })
  .input(
    z.object({
      query: z.string(),
      match_mode: z.enum(['literal', 'regexp']).default('regexp').exactOptional(),
    }),
  )
  .output(z.array(PackageSearchResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
