import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApplicationAppIdEnvironment = os
  .route({
    method: 'GET',
    path: '/application/{appId}/environment',
    tags: ['all'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), token: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApplicationAppIdEnvironment = os
  .route({
    method: 'PUT',
    path: '/application/{appId}/environment',
    tags: ['all'],
    successDescription: 'Status 200',
  })
  .input(v.object({ appId: v.string(), token: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
