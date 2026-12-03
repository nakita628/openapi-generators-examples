import { os } from '@orpc/server'
import { type } from 'arktype'

export const getConvert = os
  .route({
    method: 'GET',
    path: '/convert',
    tags: ['conversion'],
    summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
    successDescription: 'default',
  })
  .input(type({ url: type('string.url') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConvert = os
  .route({
    method: 'POST',
    path: '/convert',
    tags: ['conversion'],
    summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
    successDescription: 'default',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
