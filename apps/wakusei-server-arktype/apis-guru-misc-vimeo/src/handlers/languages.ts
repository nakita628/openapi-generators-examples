import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['Videos\\Languages'],
    summary: 'Get all languages',
    successDescription: 'The languages were returned.',
  })
  .input(type({ 'filter?': type("'texttracks'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
