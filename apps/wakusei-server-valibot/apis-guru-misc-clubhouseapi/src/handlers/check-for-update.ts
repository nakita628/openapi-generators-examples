import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCheckForUpdate = os
  .route({
    method: 'GET',
    path: '/check_for_update',
    summary:
      'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
    successDescription: 'successful response',
  })
  .input(
    v.object({
      is_testflight: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
