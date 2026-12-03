import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEnvironment = os
  .route({
    method: 'GET',
    path: '/environment/',
    summary: 'Environment: Get',
    description: 'pass rendering metadata to the client-side scripts',
    successDescription: 'Success',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
