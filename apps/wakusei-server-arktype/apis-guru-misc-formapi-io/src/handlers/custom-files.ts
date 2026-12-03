import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCustomFiles = os
  .route({
    method: 'POST',
    path: '/custom_files',
    tags: ['PDF'],
    summary: 'Create a new custom file from a cached presign upload',
    successStatus: 201,
    successDescription: 'returns the custom file',
  })
  .input(
    type({
      cache_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      custom_file: type({ id: 'string', url: 'string', '+': 'reject' }),
      'errors?': 'string[]',
      status: "'success' | 'error'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
