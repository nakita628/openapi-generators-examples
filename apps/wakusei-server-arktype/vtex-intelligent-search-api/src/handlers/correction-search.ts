import { os } from '@orpc/server'
import { type } from 'arktype'
import { CorrectionSchema } from '../components'

export const getCorrectionSearch = os
  .route({
    method: 'GET',
    path: '/correction_search',
    tags: ['Product List Page'],
    summary: 'Get attempt of correction of a misspelled term',
    description: 'Tries to correct a misspelled term from the search.',
  })
  .input(type({ 'query?': type('string'), 'locale?': type('string | null') }))
  .output(CorrectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
