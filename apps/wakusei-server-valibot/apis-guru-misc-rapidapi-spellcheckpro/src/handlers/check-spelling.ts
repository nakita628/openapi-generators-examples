import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCheckSpelling = os
  .route({
    method: 'POST',
    path: '/check_spelling',
    summary: 'Check Spelling (Russian)',
    description: 'Check Spelling (Russian)',
  })
  .input(
    v.partial(
      v.object({
        lang_code: v.pipe(v.string(), v.metadata({ examples: ['ru'] })),
        text: v.pipe(v.string(), v.metadata({ examples: ['Добрый вее!'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
