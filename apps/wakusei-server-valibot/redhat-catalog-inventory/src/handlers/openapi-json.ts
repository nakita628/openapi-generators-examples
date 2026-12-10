import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'Return this API document in JSON format',
    successDescription: 'The API document for this version of the API',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
