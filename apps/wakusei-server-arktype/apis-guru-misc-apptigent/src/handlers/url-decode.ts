import { os } from '@orpc/server'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const postURLDecode = os
  .route({
    method: 'POST',
    path: '/URLDecode',
    tags: ['Text'],
    summary: 'Text - Decode URL',
    description: 'Decode an encoded URL',
  })
  .input(type({ source: type('string').describe('Encoded string variable or text value') }))
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
