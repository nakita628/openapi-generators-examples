import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCheckSpelling = os
  .route({
    method: 'POST',
    path: '/check_spelling',
    summary: 'Check Spelling (Russian)',
    description: 'Check Spelling (Russian)',
  })
  .input(type({ 'lang_code?': 'string', 'text?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
