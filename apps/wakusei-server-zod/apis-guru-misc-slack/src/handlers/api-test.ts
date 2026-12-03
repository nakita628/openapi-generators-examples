import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getApiTest = os
  .route({
    method: 'GET',
    path: '/api.test',
    tags: ['api'],
    description: 'Checks API calling code.',
    successDescription: 'Standard success response',
  })
  .input(z.object({ error: z.string().exactOptional(), foo: z.string().exactOptional() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['ok'].includes(key) || z.object({}).safeParse(value).success,
        ),
      )
      .meta({ description: 'Schema for successful response api.test method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
