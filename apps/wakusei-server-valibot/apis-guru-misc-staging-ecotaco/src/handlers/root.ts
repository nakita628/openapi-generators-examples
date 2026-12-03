import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ version: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
