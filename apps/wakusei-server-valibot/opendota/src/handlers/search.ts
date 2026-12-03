import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['search'],
    summary: 'GET /search',
    description: 'Search players by personaname.',
    successDescription: 'Success',
  })
  .input(v.object({ q: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
