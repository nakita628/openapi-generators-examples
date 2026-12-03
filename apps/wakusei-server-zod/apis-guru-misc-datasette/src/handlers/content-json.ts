import { os } from '@orpc/server'
import * as z from 'zod'

export const getContentJson = os
  .route({
    method: 'GET',
    path: '/content.json',
    summary: 'Execute a SQLite SQL query against the content database',
    description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
    successDescription: 'Successful SQL results',
  })
  .input(z.object({ sql: z.string(), _shape: z.literal('array') }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
