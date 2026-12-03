import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'Status',
    description: 'It "status" == true then API is up, else the API is down',
    successDescription: 'Successful Response',
  })
  .output(type({ 'status?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
