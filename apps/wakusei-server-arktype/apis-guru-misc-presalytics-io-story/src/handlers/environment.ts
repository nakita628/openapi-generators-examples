import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEnvironment = os
  .route({
    method: 'GET',
    path: '/environment/',
    summary: 'Environment: Get',
    description: 'pass rendering metadata to the client-side scripts',
    successDescription: 'Success',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
