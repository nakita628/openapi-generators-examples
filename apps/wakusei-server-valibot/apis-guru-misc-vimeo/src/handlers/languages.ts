import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['Videos\\Languages'],
    summary: 'Get all languages',
    successDescription: 'The languages were returned.',
  })
  .input(v.object({ filter: v.optional(v.literal('texttracks')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
