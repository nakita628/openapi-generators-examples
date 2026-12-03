import { os } from '@orpc/server'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

export const postValidateEmail = os
  .route({
    method: 'POST',
    path: '/ValidateEmail',
    tags: ['Text'],
    summary: 'Text - Validate email',
    description: 'Determine if an email address is valid',
  })
  .input(
    v.pipe(
      v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
      v.metadata({ examples: [{ source: 'some user @ bademail-com' }] }),
    ),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
