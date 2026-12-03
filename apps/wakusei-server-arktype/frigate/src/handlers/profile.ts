import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile',
    tags: ['Auth'],
    summary: 'Get user profile',
    description:
      "**Access:** Any authenticated user.\n\nReturns the current authenticated user's profile including username, role, and allowed cameras. This endpoint requires authentication and returns information about the user's permissions.",
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfileActive = os
  .route({
    method: 'GET',
    path: '/profile/active',
    tags: ['App'],
    summary: 'Get Active Profile',
    description: '**Access:** Admin role required.\n\nGet the currently active profile.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
