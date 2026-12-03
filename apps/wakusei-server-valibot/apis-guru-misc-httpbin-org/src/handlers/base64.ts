import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBase64Value = os
  .route({
    method: 'GET',
    path: '/base64/{value}',
    tags: ['Dynamic data'],
    summary: 'Decodes base64url-encoded string.',
    successDescription: 'Decoded base64 content.',
  })
  .input(v.object({ value: v.optional(v.string(), 'SFRUUEJJTiBpcyBhd2Vzb21l') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
