import { os } from '@orpc/server'
import * as z from 'zod'

export const getApplicationAppIdEnvironment = os
  .route({
    method: 'GET',
    path: '/application/{appId}/environment',
    tags: ['all'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationAppIdEnvironment = os
  .route({
    method: 'PUT',
    path: '/application/{appId}/environment',
    tags: ['all'],
    successDescription: 'Status 200',
  })
  .input(z.object({ appId: z.string(), token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
