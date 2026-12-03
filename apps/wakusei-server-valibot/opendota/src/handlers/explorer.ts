import { os } from '@orpc/server'
import * as v from 'valibot'

export const getExplorer = os
  .route({
    method: 'GET',
    path: '/explorer',
    tags: ['explorer'],
    summary: 'GET /explorer',
    description: 'Submit arbitrary SQL queries to the database',
    successDescription: 'Success',
  })
  .input(v.object({ sql: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
