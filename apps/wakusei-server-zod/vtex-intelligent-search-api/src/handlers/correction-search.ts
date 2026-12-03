import { os } from '@orpc/server'
import * as z from 'zod'
import { CorrectionSchema } from '../components'

export const getCorrectionSearch = os
  .route({
    method: 'GET',
    path: '/correction_search',
    tags: ['Product List Page'],
    summary: 'Get attempt of correction of a misspelled term',
    description: 'Tries to correct a misspelled term from the search.',
  })
  .input(
    z.object({ query: z.string().exactOptional(), locale: z.string().nullable().exactOptional() }),
  )
  .output(CorrectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
