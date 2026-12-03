import { os } from '@orpc/server'
import * as v from 'valibot'

export const getContentJson = os
  .route({
    method: 'GET',
    path: '/content.json',
    summary: 'Execute a SQLite SQL query against the content database',
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    successDescription: 'Successful SQL results',
  })
  .input(v.object({ sql: v.string(), _shape: v.literal('array') }))
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
