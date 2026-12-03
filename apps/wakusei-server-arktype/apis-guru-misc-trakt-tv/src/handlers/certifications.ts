import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCertificationsType = os
  .route({
    method: 'GET',
    path: '/certifications/{type}',
    tags: ['Certifications'],
    summary: 'Get certifications',
    description: 'Get a list of all certifications, including names, slugs, and descriptions.',
  })
  .input(type({ type: type("'movies' | 'shows'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
