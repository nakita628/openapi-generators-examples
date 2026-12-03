import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRelativeRedirectN = os
  .route({
    method: 'GET',
    path: '/relative-redirect/{n}',
    tags: ['Redirects'],
    summary: 'Relatively 302 Redirects n times.',
  })
  .input(
    v.object({
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
