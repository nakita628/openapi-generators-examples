import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ query: type('string'), 'match_mode?': type("'literal' | 'regexp'") }))
  .output(type(PackageSearchResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
