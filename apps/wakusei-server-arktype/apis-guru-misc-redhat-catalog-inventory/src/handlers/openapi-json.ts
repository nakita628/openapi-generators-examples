import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'Return this API document in JSON format',
    successDescription: 'The API document for this version of the API',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
