import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getApiTest = os
  .route({
    method: 'GET',
    path: '/api.test',
    tags: ['api'],
    description: 'Checks API calling code.',
    successDescription: 'Standard success response',
  })
  .input(type({ 'error?': type('string'), 'foo?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema })
      .narrow((data) =>
        Object.entries(data).every(
          ([key, value]) => ['ok'].includes(key) || type({}).allows(value),
        ),
      )
      .describe('Schema for successful response api.test method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
