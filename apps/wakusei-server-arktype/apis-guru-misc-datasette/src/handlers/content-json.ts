import { os } from '@orpc/server'
import { type } from 'arktype'

export const getContentJson = os
  .route({
    method: 'GET',
    path: '/content.json',
    summary: 'Execute a SQLite SQL query against the content database',
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    successDescription: 'Successful SQL results',
  })
  .input(type({ sql: type('string'), _shape: type("'array'") }))
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
