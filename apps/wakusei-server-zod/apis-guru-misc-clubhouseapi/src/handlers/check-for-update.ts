import { os } from '@orpc/server'
import * as z from 'zod'

export const getCheckForUpdate = os
  .route({
    method: 'GET',
    path: '/check_for_update',
    summary:
      'Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)',
    successDescription: 'successful response',
  })
  .input(
    z.object({
      is_testflight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
