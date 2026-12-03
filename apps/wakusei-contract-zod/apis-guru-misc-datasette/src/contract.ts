import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getContentJson: oc
    .route({
      method: 'GET',
      path: '/content.json',
      summary: 'Execute a SQLite SQL query against the content database',
      description: 'Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.',
      successDescription: 'Successful SQL results',
    })
    .input(z.object({ sql: z.string(), _shape: z.literal('array') }))
    .output(z.array(z.object({}))),
}
