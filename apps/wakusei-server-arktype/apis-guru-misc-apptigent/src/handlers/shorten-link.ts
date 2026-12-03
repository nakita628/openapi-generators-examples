import { os } from '@orpc/server'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const postShortenLink = os
  .route({
    method: 'POST',
    path: '/ShortenLink',
    tags: ['Text'],
    summary: 'Text - Shorten hyperlink',
    description: 'Generate a simple, short URL from a complex URL',
  })
  .input(type({ source: type('string').describe('String variable or text value') }))
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
