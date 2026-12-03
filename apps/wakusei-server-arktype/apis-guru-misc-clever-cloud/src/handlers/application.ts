import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApplicationAppIdEnvironment = os
  .route({
    method: 'GET',
    path: '/application/{appId}/environment',
    tags: ['all'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), 'token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationAppIdEnvironment = os
  .route({
    method: 'PUT',
    path: '/application/{appId}/environment',
    tags: ['all'],
    successDescription: 'Status 200',
  })
  .input(type({ appId: type('string'), 'token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
