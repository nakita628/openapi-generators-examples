import { os } from '@orpc/server'
import * as v from 'valibot'

export const getClientConfigureGet = os
  .route({
    method: 'GET',
    path: '/client/configure/get',
    tags: ['client filters'],
    summary: 'get client filters',
    description: 'get client filters',
    successDescription: 'Successfully get client filters',
  })
  .input(v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }))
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
  .input(v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
