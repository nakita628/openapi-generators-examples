import { os } from '@orpc/server'
import { type } from 'arktype'
import { QuerySchema } from '../components'

export const postQuery = os
  .route({
    method: 'POST',
    path: '/Query',
    tags: ['Query'],
    summary: 'Get the query result',
    description: 'Get the results for the specified query',
    successDescription: 'The result of the query execution',
  })
  .input(QuerySchema)
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
