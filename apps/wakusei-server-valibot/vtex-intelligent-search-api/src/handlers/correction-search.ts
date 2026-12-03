import { os } from '@orpc/server'
import * as v from 'valibot'
import { CorrectionSchema } from '../components'

export const getCorrectionSearch = os
  .route({
    method: 'GET',
    path: '/correction_search',
    tags: ['Product List Page'],
    summary: 'Get attempt of correction of a misspelled term',
    description: 'Tries to correct a misspelled term from the search.',
  })
  .input(v.object({ query: v.optional(v.string()), locale: v.optional(v.nullable(v.string())) }))
  .output(CorrectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
