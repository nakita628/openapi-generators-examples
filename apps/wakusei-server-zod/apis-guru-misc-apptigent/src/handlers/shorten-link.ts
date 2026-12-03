import { os } from '@orpc/server'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const postShortenLink = os
  .route({
    method: 'POST',
    path: '/ShortenLink',
    tags: ['Text'],
    summary: 'Text - Shorten hyperlink',
    description: 'Generate a simple, short URL from a complex URL',
  })
  .input(
    z
      .object({ source: z.string().meta({ description: 'String variable or text value' }) })
      .meta({
        examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
      }),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
