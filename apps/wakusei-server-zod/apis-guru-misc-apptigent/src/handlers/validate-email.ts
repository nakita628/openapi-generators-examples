import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .object({ source: z.string().meta({ description: 'String variable or text value' }) })
      .meta({ examples: [{ source: 'some user @ bademail-com' }] }),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
