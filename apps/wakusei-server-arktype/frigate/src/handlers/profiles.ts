import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProfiles = os
  .route({
    method: 'GET',
    path: '/profiles',
    tags: ['App'],
    summary: 'Get Profiles',
    description:
      '**Access:** Any authenticated user.\n\nList all available profiles and the currently active profile.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
