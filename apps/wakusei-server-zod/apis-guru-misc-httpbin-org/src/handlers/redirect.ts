import { os } from '@orpc/server'
import * as z from 'zod'

export const getRedirectN = os
  .route({
    method: 'GET',
    path: '/redirect/{n}',
    tags: ['Redirects'],
    summary: '302 Redirects n times.',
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
