import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['Videos\\Languages'],
    summary: 'Get all languages',
    description: 'This method returns all the video languages that Vimeo supports.',
    successDescription: 'The languages were returned.',
  })
  .input(type({ 'filter?': type("'texttracks'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
