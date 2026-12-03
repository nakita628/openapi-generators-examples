import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['EcoTa.co API Root'],
    summary: 'Retrieve the version API',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersion = os
  .route({
    method: 'GET',
    path: '/{version}',
    tags: ['EcoTa.co API Root'],
    summary: 'Retrieve the Entry Point on Version',
  })
  .input(type({ version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
