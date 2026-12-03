import { os } from '@orpc/server'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const postURLDecode = os
  .route({
    method: 'POST',
    path: '/URLDecode',
    tags: ['Text'],
    summary: 'Text - Decode URL',
    description: 'Decode an encoded URL',
  })
  .input(
    v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
      }),
      v.metadata({ examples: [{ source: 'The%20brown%20cow' }] }),
    ),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
