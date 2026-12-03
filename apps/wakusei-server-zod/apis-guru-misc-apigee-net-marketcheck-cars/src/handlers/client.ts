import { os } from '@orpc/server'
import * as z from 'zod'

export const getClientConfigureGet = os
  .route({
    method: 'GET',
    path: '/client/configure/get',
    tags: ['client filters'],
    summary: 'get client filters',
    description: 'get client filters',
    successDescription: 'Successfully get client filters',
  })
  .input(z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientConfigureSet = os
  .route({
    method: 'POST',
    path: '/client/configure/set',
    tags: ['client filters'],
    summary: 'set client filters',
    description: 'set client filters',
    successDescription: 'Successfully set client filters',
  })
  .input(z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
