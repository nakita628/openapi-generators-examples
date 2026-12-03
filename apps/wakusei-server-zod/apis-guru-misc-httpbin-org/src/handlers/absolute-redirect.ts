import { os } from '@orpc/server'
import * as z from 'zod'

export const getAbsoluteRedirectN = os
  .route({
    method: 'GET',
    path: '/absolute-redirect/{n}',
    tags: ['Redirects'],
    summary: 'Absolutely 302 Redirects n times.',
  })
  .input(
    z.object({
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
