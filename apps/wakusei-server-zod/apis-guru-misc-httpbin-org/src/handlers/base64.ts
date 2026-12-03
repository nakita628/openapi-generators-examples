import { os } from '@orpc/server'
import * as z from 'zod'

export const getBase64Value = os
  .route({
    method: 'GET',
    path: '/base64/{value}',
    tags: ['Dynamic data'],
    summary: 'Decodes base64url-encoded string.',
    successDescription: 'Decoded base64 content.',
  })
  .input(z.object({ value: z.string().default('SFRUUEJJTiBpcyBhd2Vzb21l') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
