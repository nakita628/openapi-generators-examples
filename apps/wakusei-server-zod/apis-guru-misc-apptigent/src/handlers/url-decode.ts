import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
      .meta({ examples: [{ source: 'The%20brown%20cow' }] }),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
