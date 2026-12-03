import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSetClientApiKey = os
  .route({
    method: 'GET',
    path: '/setClientApiKey',
    tags: ['search'],
    summary: 'Switch the API key used to authenticate requests',
    description: 'Switch the API key used to authenticate requests.\n',
    successStatus: 204,
    successDescription: 'No content.',
  })
  .input(v.object({ apiKey: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
