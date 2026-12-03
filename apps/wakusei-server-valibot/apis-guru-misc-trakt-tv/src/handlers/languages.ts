import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLanguagesType = os
  .route({
    method: 'GET',
    path: '/languages/{type}',
    tags: ['Languages'],
    summary: 'Get languages',
    description: 'Get a list of all langauges, including names and codes.',
  })
  .input(v.object({ type: v.picklist(['movies', 'shows']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
