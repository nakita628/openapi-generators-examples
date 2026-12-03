import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['tmdb'],
    summary: 'Languages supported by TMDB',
    description: 'Returns a list of languages in a JSON object.',
    successDescription: 'Results',
  })
  .output(
    type(type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' })).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
