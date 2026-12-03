import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpellCheckResponseSchema } from '../components'

export const getSpellcheck = os
  .route({
    method: 'GET',
    path: '/spellcheck',
    tags: ['Search API'],
    summary: 'Spell check on a search term',
    description:
      'Suggest a list of words that correct the spelling errors of a search term. This endpoint is available only in the PRO/ENTERPRISE plan.',
  })
  .input(type({ q: type('string') }))
  .output(SpellCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
