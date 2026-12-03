import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCountriesType = os
  .route({
    method: 'GET',
    path: '/countries/{type}',
    tags: ['Countries'],
    summary: 'Get countries',
    description: 'Get a list of all countries, including names and codes.',
  })
  .input(v.object({ type: v.picklist(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
