import { os } from '@orpc/server'
import { type } from 'arktype'

export const getExplorer = os
  .route({
    method: 'GET',
    path: '/explorer',
    tags: ['explorer'],
    summary: 'GET /explorer',
    description: 'Submit arbitrary SQL queries to the database',
    successDescription: 'Success',
  })
  .input(type({ 'sql?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
