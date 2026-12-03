import { os } from '@orpc/server'
import { type } from 'arktype'

export const getJurisdiction = os
  .route({
    method: 'GET',
    path: '/jurisdiction',
    tags: ['resources'],
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    successDescription: 'List of packages',
  })
  .input(type({ 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
