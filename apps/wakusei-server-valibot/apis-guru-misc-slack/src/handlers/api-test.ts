import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getApiTest = os
  .route({
    method: 'GET',
    path: '/api.test',
    tags: ['api'],
    description: 'Checks API calling code.',
    successDescription: 'Standard success response',
  })
  .input(v.object({ error: v.optional(v.string()), foo: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) => ['ok'].includes(key) || v.safeParse(v.object({}), value).success,
          ),
        ),
      ),
      v.description('Schema for successful response api.test method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
