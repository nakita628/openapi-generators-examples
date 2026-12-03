import { os } from '@orpc/server'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const postValidateEmail = os
  .route({
    method: 'POST',
    path: '/ValidateEmail',
    tags: ['Text'],
    summary: 'Text - Validate email',
    description: 'Determine if an email address is valid',
  })
  .input(type({ source: type('string').describe('String variable or text value') }))
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
