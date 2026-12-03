import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBase64Value = os
  .route({
    method: 'GET',
    path: '/base64/{value}',
    tags: ['Dynamic data'],
    summary: 'Decodes base64url-encoded string.',
    successDescription: 'Decoded base64 content.',
  })
  .input(type({ value: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
