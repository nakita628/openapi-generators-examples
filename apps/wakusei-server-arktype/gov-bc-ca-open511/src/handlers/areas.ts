import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAreas = os
  .route({
    method: 'GET',
    path: '/areas',
    tags: ['resources'],
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    successDescription: 'List of packages',
  })
  .input(type({ 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
