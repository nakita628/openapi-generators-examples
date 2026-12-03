import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['tmdb'],
    summary: 'Regions supported by TMDB',
    description: 'Returns a list of regions in a JSON object.',
    successDescription: 'Results',
  })
  .output(type(type({ 'iso_3166_1?': 'string', 'english_name?': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
