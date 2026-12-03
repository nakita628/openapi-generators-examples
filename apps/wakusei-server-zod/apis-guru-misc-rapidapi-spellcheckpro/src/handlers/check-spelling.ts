import { os } from '@orpc/server'
import * as z from 'zod'

export const postCheckSpelling = os
  .route({
    method: 'POST',
    path: '/check_spelling',
    summary: 'Check Spelling (Russian)',
    description: 'Check Spelling (Russian)',
  })
  .input(
    z.object({
      lang_code: z
        .string()
        .meta({ examples: ['ru'] })
        .exactOptional(),
      text: z
        .string()
        .meta({ examples: ['Добрый вее!'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
