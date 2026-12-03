import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
      v.metadata({
        examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
      }),
    ),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
